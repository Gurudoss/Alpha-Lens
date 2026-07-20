import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { LineChart, Mail, Lock, Eye, EyeOff, TrendingUp, Brain, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { APP_NAME, APP_TAGLINE } from '@/constants';

const schema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  rememberMe: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

const FEATURES = [
  { icon: TrendingUp, title: 'Real-time Analytics', description: 'Track portfolio performance with live market data' },
  { icon: Brain, title: 'AI-Powered Insights', description: 'Get intelligent recommendations from our AI assistant' },
  { icon: ShieldCheck, title: 'Risk Management', description: 'Monitor and manage portfolio risk with advanced metrics' },
  { icon: Sparkles, title: 'Investment Memos', description: 'Create and share professional investment research' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const rememberMe = watch('rememberMe');

  const onSubmit = async (data: FormValues) => {
    await login({
      email: data.email,
      password: data.password,
      rememberMe: data.rememberMe,
    });
    const authError = useAuthStore.getState().error;
    if (!authError) {
      toast({ title: 'Welcome back!', description: 'You have successfully signed in.' });
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="hidden w-1/2 flex-col justify-between bg-sidebar p-12 lg:flex"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(circle at 30% 20%, var(--primary) 0%, transparent 50%), radial-gradient(circle at 70% 80%, var(--primary) 0%, transparent 50%)',
          }}
        />
        <div className="relative flex items-center gap-3">
          <LineChart className="h-10 w-10 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-sidebar-foreground">{APP_NAME}</h1>
            <p className="text-sm text-sidebar-foreground/60">{APP_TAGLINE}</p>
          </div>
        </div>

        <div className="relative flex flex-col gap-6">
          <h2 className="text-3xl font-bold text-sidebar-foreground">
            AI-Powered Investment Intelligence
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.2 }}
                className="rounded-lg border border-sidebar-accent/20 bg-sidebar-accent/10 p-4"
              >
                <feature.icon className="mb-2 h-6 w-6 text-primary" />
                <h3 className="text-sm font-semibold text-sidebar-foreground">{feature.title}</h3>
                <p className="mt-1 text-xs text-sidebar-foreground/60">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative text-xs text-sidebar-foreground/40">
          © 2024 {APP_NAME}. All rights reserved.
        </div>
      </motion.div>

      <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <LineChart className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">{APP_NAME}</span>
          </div>

          <h2 className="text-2xl font-bold">Sign in to your account</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter your credentials to access the platform
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="analyst@alphalens.io"
                  className="pl-9"
                  {...register('email')}
                  onChange={() => error && clearError()}
                />
              </div>
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="px-9"
                  {...register('password')}
                  onChange={() => error && clearError()}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="rememberMe"
                checked={rememberMe}
                onCheckedChange={(checked) => setValue('rememberMe', checked === true)}
              />
              <Label htmlFor="rememberMe" className="text-sm font-normal">
                Remember me for 30 days
              </Label>
            </div>

            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 rounded-md border border-border bg-muted/30 p-3">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold">Demo credentials:</span> Use any email and password (min 6 characters) to sign in.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
