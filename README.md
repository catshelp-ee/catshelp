# Setup 
### Backend/Server (For windows)
1. Download Laravel Herd for easy php development
https://herd.laravel.com/windows
2. In Laravel Herd general tab add catshelp/apps folder under Herd paths (Herd should automatically deploy the app)
3. Run ```composer install``` or ```composer update``` in apps\server folder
4. Download mariadb
5. Create the database in mariadb
6. Add environment files (Not needed if done in other step)
    - Create the .env file in root folder based on the example
    - Create the .env file in apps/server folder based on the example
    - Add credentials.json to root folder
7. Run migrations
    - ```php artisan migrate:install``` --- Creates a migration table in the db
    - ```php artisan migrate``` --- Runs database migrations


### Frontend/Client
1. Download node
2. Run ```npm install``` in the root folder to install node dependencies
3. Add environment files (Not needed if done in other step)
    - Create the .env file in root folder based on the example
    - Create the .env file in apps/server folder based on the example
    - Add credentials.json to root folder
4. To launch run in root folder
    - ```npm run client``` --- Developing with server
    - ```npm run client:mock``` --- Developing with mocked server


# Migrations
Creating a migration script:
```php artisan make:migration script-name```

# Running cron jobs
php artisan tokens:prune-revoked

# Reccomended VS code extensions
- Git Graph
- PHP Debug
- Laravel - To use laravel extensions command palette features properly add apps/server folder to the workspace. File -> Add Folder to Workspace
- PHP Intelephense

# Debugging backend
See how to turn on xdebug in php:
https://herd.laravel.com/docs/windows/debugging/xdebug

- Download the Xdebug helper by Jetbrains extension for your browser
- Create a launch.json in vscode
- Run with F5

# Deploying in zone
Run script: ```deploy.sh {path to folder in htdocs ex ../htdocs/liides}```
