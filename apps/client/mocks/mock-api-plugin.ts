/**
 * Vite dev-server plugin that answers /api/* requests from in-memory fixtures,
 * so the frontend can be developed without the Laravel backend.
 *
 * Enabled with `vite --mode mock` (npm run dev:mock). State lives in memory and
 * resets when the dev server restarts.
 *
 * Env options:
 *   MOCK_USER=admin|foster   which user is logged in (default: admin)
 *   MOCK_DELAY=<ms>          artificial latency per request (default: 200)
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

import type { Profile } from '../src/interfaces/profile.ts';
import { catImage, createDb, groupReminders, type MockDb, toSummary, users } from './data.ts';

type Ctx = { params: string[]; body: unknown; db: MockDb; res: ServerResponse; origin: string };
type Handler = (ctx: Ctx) => unknown;

/**
 * Mirrors the backend's AuthService::attachTokenCookie: the frontend only checks the
 * JS-readable `catshelp` flag cookie (see src/pages/protected-route.tsx). The real JWT cookie
 * is irrelevant here since the mock keeps login state in memory.
 */
const LOGIN_COOKIE = 'catshelp';
const setLoginCookie = (res: ServerResponse, loggedIn: boolean) =>
    res.appendHeader(
        'Set-Cookie',
        loggedIn ? `${LOGIN_COOKIE}=true; Path=/; Max-Age=${60 * 60 * 24}; SameSite=Lax` : `${LOGIN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`,
    );

const logIn = (db: MockDb, res: ServerResponse) => {
    db.currentUserId = db.loginUserId;
    setLoginCookie(res, true);
};

const send = (res: ServerResponse, status: number, data: unknown) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
};

class HttpError extends Error {
    constructor(
        public status: number,
        message: string,
    ) {
        super(message);
    }
}

const readBody = (req: IncomingMessage): Promise<unknown> =>
    new Promise((resolve, reject) => {
        const chunks: Buffer[] = [];
        req.on('data', (c: Buffer) => chunks.push(c));
        req.on('end', () => {
            const raw = Buffer.concat(chunks).toString('utf8');
            if (!raw || !req.headers['content-type']?.includes('application/json')) {
                resolve(raw || null);
                return;
            }
            try {
                resolve(JSON.parse(raw));
            } catch {
                resolve(raw);
            }
        });
        req.on('error', reject);
    });

const requireAuth = (db: MockDb) => {
    const user = users.find((u) => u.id === db.currentUserId);
    if (!user) throw new HttpError(401, 'Unauthenticated');
    return user;
};

const requireCat = (db: MockDb, id: string) => {
    const cat = db.cats.get(Number(id));
    if (!cat) throw new HttpError(404, 'Animal not found');
    return cat;
};

const routes: [method: string, pattern: RegExp, handler: Handler][] = [
    // --- auth ---
    ['POST', /^\/auth\/login-google$/, ({ db, res }) => {
        logIn(db, res);
        return { message: 'Logged in' };
    }],
    ['POST', /^\/auth\/login-email$/, ({ origin }) => {
        console.info(`
  [mock-api] Magic login link: ${origin}/api/verify?token=mock
`);
        return { message: 'Email sent' };
    }],
    ['POST', /^\/auth\/logout$/, ({ db, res }) => {
        db.currentUserId = null;
        setLoginCookie(res, false);
        return { message: 'Logged out' };
    }],

    // --- users ---
    ['GET', /^\/users$/, ({ db }) => (requireAuth(db), users)],
    ['GET', /^\/users\/([^/]+)$/, ({ db, params: [id] }) => {
        const me = requireAuth(db);
        if (id === 'me' || id === 'NaN') return me;
        const user = users.find((u) => u.id === Number(id));
        if (!user) throw new HttpError(404, 'User not found');
        return user;
    }],
    ['GET', /^\/users\/([^/]+)\/animals$/, ({ db, params: [id] }) => {
        const me = requireAuth(db);
        const userId = id === 'me' || id === 'NaN' ? me.id : Number(id);
        return [...db.cats.values()].filter((c) => c.seed.fosterUserId === userId).map((c) => toSummary(db, c.seed.id));
    }],
    ['GET', /^\/users\/([^/]+)\/reminders$/, ({ db, params: [id] }) => {
        const me = requireAuth(db);
        const userId = id === 'me' || id === 'NaN' ? me.id : Number(id);
        return groupReminders([...db.cats.values()].filter((c) => c.seed.fosterUserId === userId).flatMap((c) => c.reminders));
    }],

    // --- animals ---
    ['GET', /^\/animals$/, ({ db }) => {
        if (requireAuth(db).role !== 'ADMIN') throw new HttpError(403, 'Unauthorized');
        return [...db.cats.keys()].map((id) => toSummary(db, id));
    }],
    ['POST', /^\/animals$/, ({ db, body }) => {
        requireAuth(db);
        const id = db.nextAnimalId++;
        const template = db.cats.values().next().value!;
        const data = (body ?? {}) as Record<string, string>;
        db.cats.set(id, {
            seed: { ...template.seed, id, name: `Uus kass ${id}`, location: data.location ?? '', fosterUserId: db.currentUserId! },
            profile: {
                ...structuredClone(template.profile),
                animalId: id,
                images: [],
                mainInfo: { ...template.profile.mainInfo, name: `Uus kass ${id}`, findLocation: data.location ?? '' },
            },
            reminders: [],
        });
        return id;
    }],
    ['PUT', /^\/animals$/, ({ db, body }) => {
        requireAuth(db);
        const profile = body as Profile;
        const cat = requireCat(db, String(profile?.animalId));
        cat.profile = profile;
        return profile;
    }],
    ['POST', /^\/animals\/find$/, ({ db }) => [...db.cats.keys()].map((id) => toSummary(db, id))],
    ['GET', /^\/animals\/(\d+)\/profile$/, ({ db, params: [id] }) => (requireAuth(db), requireCat(db, id).profile)],
    ['GET', /^\/animals\/(\d+)\/reminders$/, ({ db, params: [id] }) => (requireAuth(db), groupReminders(requireCat(db, id).reminders))],
    ['PUT', /^\/animals\/reminders\/(\d+)$/, ({ db, params: [id], body }) => {
        requireAuth(db);
        for (const cat of db.cats.values()) {
            const t = cat.reminders.find((x) => x.id === Number(id));
            if (t) {
                Object.assign(t, body);
                return t;
            }
        }
        throw new HttpError(404, 'Reminder not found');
    }],

    // --- images ---
    ['POST', /^\/images$/, ({ db, body }) => {
        requireAuth(db);
        // Multipart isn't parsed; add a placeholder image per uploaded file instead.
        const raw = typeof body === 'string' ? body : '';
        const fileCount = Math.max(1, (raw.match(/name="files"/g) ?? []).length);
        const animalId = Number(raw.match(/name="animalId"\r\n\r\n(\d+)/)?.[1]);
        const cat = db.cats.get(animalId);
        const added = Array.from({ length: fileCount }, () => ({
            id: db.nextImageId++,
            data: catImage('#118ab2', 'upload'),
            type: 'image/svg+xml',
        }));
        cat?.profile.images.push(...added);
        return added;
    }],
];

export const mockApiPlugin = (): Plugin => ({
    name: 'catshelp-mock-api',
    apply: 'serve',
    configureServer(server) {
        const role = (process.env.MOCK_USER ?? 'admin').toLowerCase();
        const delay = Number(process.env.MOCK_DELAY ?? 200);
        const db = createDb(role === 'foster' ? 2 : 1);

        server.config.logger.info(`\n  [mock-api] Serving /api from fixtures as ${role} user (delay ${delay}ms)\n`);

        // Keep the browser's `catshelp` flag cookie in sync with the mock login state on page
        // loads, so you start logged in (or get logged out after a server restart with no user).
        server.middlewares.use((req, res, next) => {
            const isPageLoad = req.method === 'GET' && req.headers.accept?.includes('text/html') && !req.url?.startsWith('/api');
            if (isPageLoad) {
                const hasCookie = new RegExp(`(^|;\\s*)${LOGIN_COOKIE}=`).test(req.headers.cookie ?? '');
                const loggedIn = db.currentUserId !== null;
                if (hasCookie !== loggedIn) setLoginCookie(res, loggedIn);
            }
            next();
        });

        server.middlewares.use('/api', async (req, res) => {
            const origin = `http://${req.headers.host ?? 'localhost'}`;
            const url = new URL(req.url ?? '/', origin);
            const path = url.pathname.replace(/\/+$/, '') || '/';
            const method = req.method ?? 'GET';

            // Magic link from login-email: log in and redirect to the app, like the backend does.
            if (method === 'GET' && path === '/verify') {
                logIn(db, res);
                res.statusCode = 302;
                res.setHeader('Location', server.config.base);
                res.end();
                return;
            }

            const match = routes
                .map(([m, pattern, handler]) => ({ m, handler, params: path.match(pattern) }))
                .find((r) => r.m === method && r.params);

            if (delay > 0) await new Promise((r) => setTimeout(r, delay));

            if (!match) {
                server.config.logger.warn(`[mock-api] No mock for ${method} /api${path}`);
                send(res, 404, { message: `No mock for ${method} /api${path}` });
                return;
            }

            try {
                const body = method === 'GET' ? null : await readBody(req);
                const result = await match.handler({ params: match.params!.slice(1), body, db, res, origin });
                send(res, 200, result ?? null);
            } catch (err) {
                const status = err instanceof HttpError ? err.status : 500;
                send(res, status, { message: err instanceof Error ? err.message : String(err) });
            }
        });
    },
});
