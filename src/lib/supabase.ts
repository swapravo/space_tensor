export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  organization: string;
  projectType: string;
  message: string;
  createdAt?: string;
}

export const saveContactMessage = async (formData: ContactMessage): Promise<boolean> => {
  try {
    const response = await fetch('http://localhost:3001/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
        projectType: formData.projectType,
        message: formData.message,
      }),
    });

    return response.ok;
  } catch (error) {
    console.error('Error saving message:', error);
    return false;
  }
};