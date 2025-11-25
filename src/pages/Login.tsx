import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../providers/AuthProvider';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { cn } from '../utils';
import toast from 'react-hot-toast';

// Validation schema
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@demo.com',
      password: 'demo123',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      await login(data);
      toast.success('Login successful!');
      // Redirect to dashboard after successful login
      navigate('/dashboard', { replace: true });
    } catch (error) {
      console.error('Login failed:', error);
      toast.error('Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPVerification = async () => {
    if (otpValue.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    
    setIsLoading(true);
    try {
      // Mock OTP verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('OTP verified successfully!');
      setShowOTP(false);
      // Redirect to dashboard after successful OTP verification
      navigate('/dashboard', { replace: true });
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    const email = watch('email');
    if (!email) {
      toast.error('Please enter your email address first');
      return;
    }
    toast.success('Password reset link sent to your email!');
  };

  if (showOTP) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4">
        <div className="w-full max-w-md">
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 mx-auto bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">🔐</span>
              </div>
              <CardTitle className="text-2xl">Enter Verification Code</CardTitle>
              <CardDescription>
                We've sent a 6-digit code to your {loginMethod}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center space-x-2">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    className="w-12 h-12 text-center text-lg font-semibold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    value={otpValue[index] || ''}
                    onChange={(e) => {
                      const target = e.target as HTMLInputElement;
                      const newOTP = otpValue.split('');
                      newOTP[index] = target.value;
                      setOtpValue(newOTP.join(''));
                      
                      // Auto-focus next input
                      if (target.value && index < 5) {
                        const nextInput = target.parentElement?.children[index + 1] as HTMLInputElement;
                        nextInput?.focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      const target = e.target as HTMLInputElement;
                      // Auto-focus previous input on backspace
                      if (e.key === 'Backspace' && !otpValue[index] && index > 0) {
                        const prevInput = target.parentElement?.children[index - 1] as HTMLInputElement;
                        prevInput?.focus();
                      }
                    }}
                  />
                ))}
              </div>
              
              <Button
                onClick={handleOTPVerification}
                loading={isLoading}
                className="w-full"
                size="lg"
              >
                Verify Code
              </Button>
              
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowOTP(false)}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Back to Login
                </button>
                <span className="mx-2 text-gray-300">|</span>
                <button
                  type="button"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Resend Code
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:px-8 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="mx-auto w-full max-w-sm">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm mb-8">
              <span className="text-white text-4xl font-bold">🏠</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Real Estate Admin
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              Manage your properties, tenants, and operations with our comprehensive admin platform.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white">250+</div>
              <div className="text-blue-100 text-sm">Properties</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white">98%</div>
              <div className="text-blue-100 text-sm">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile Logo */}
          <div className="text-center mb-8 lg:hidden">
            <div className="w-16 h-16 mx-auto bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-white text-2xl font-bold">🏠</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Real Estate Admin</h1>
          </div>

          <Card className="shadow-xl border-0">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Welcome Back
              </CardTitle>
              <CardDescription>
                Sign in to access your admin dashboard
              </CardDescription>
            </CardHeader>
            
            {/* Demo Credentials Info */}
            <div className="px-6 pb-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
                <h3 className="font-semibold text-blue-900 mb-2">🚀 Demo Credentials</h3>
                <div className="text-blue-800 space-y-1 text-xs">
                  <div><strong>Email:</strong> admin@demo.com</div>
                  <div><strong>Password:</strong> demo123</div>
                  <div><strong>Phone:</strong> +1234567890</div>
                  <div><strong>OTP:</strong> 123456</div>
                </div>
              </div>
            </div>
            
            <CardContent>
              {/* Login Method Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
                <button
                  type="button"
                  onClick={() => setLoginMethod('email')}
                  className={cn(
                    'flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all',
                    loginMethod === 'email'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  📧 Email
                </button>
                <button
                  type="button"
                  onClick={() => setLoginMethod('phone')}
                  className={cn(
                    'flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all',
                    loginMethod === 'phone'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  📱 Phone
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Input
                  {...register('email')}
                  label={loginMethod === 'email' ? 'Email Address' : 'Phone Number'}
                  type={loginMethod === 'email' ? 'email' : 'tel'}
                  placeholder={loginMethod === 'email' ? 'admin@demo.com' : '+1234567890'}
                  error={errors.email?.message}
                  leftIcon={loginMethod === 'email' ? '📧' : '📱'}
                />

                <Input
                  {...register('password')}
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  error={errors.password?.message}
                  leftIcon="🔒"
                />

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="space-y-3">
                  <Button
                    type="submit"
                    loading={isLoading}
                    className="w-full"
                    size="lg"
                  >
                    Sign In
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowOTP(true)}
                    className="w-full"
                    size="lg"
                  >
                    Login with OTP
                  </Button>
                </div>
              </form>

              <div className="mt-8 text-center">
                <p className="text-sm text-gray-600">
                  🎭 Demo credentials: admin@demo.com / demo123 or +1234567890 / demo123
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}