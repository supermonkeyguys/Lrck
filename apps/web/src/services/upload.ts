import request from '@/lib/request';

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  const res = await request.post<any, { url: string }>('/upload/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  // Because request.ts unwraps the response data, `res` is directly the data object.
  // Wait, let's make sure that's how request.ts behaves.
  return res.url;
};
