import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { authService } from '@/Services/auth.service';

export const useLogin = () => {
  const loginStore = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (res) => {
      const token = res.data.token;
      
      if (!token) {
        toast.error('No se recibió token de autenticación');
        return;
      } 
      // Guardar token y un usuario básico
      loginStore(token, { usuario: 'admin', roles: ['ROLE_admin'] });
      
      toast.success('Bienvenido al sistema');
      navigate('/dashboard');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al iniciar sesión';
      toast.error(message);
    },
  });
};

export const useLogout = () => {
  const logoutStore = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  return () => {
    logoutStore();
    navigate('/login');
    toast.info('Sesión cerrada');
  };
};