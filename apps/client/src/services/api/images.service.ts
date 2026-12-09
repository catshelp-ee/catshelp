import axios from 'axios';

export const imagesApi = {
    upload: (files: File[], animalId: number) => {
        const formData = new FormData();
        files.forEach((file) => formData.append('files', file));
        formData.append('animalId', String(animalId));

        return axios
            .post('/api/images', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true,
            })
            .then((r) => r.data);
    },
};
