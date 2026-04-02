import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { loginUser } from '../utils/storage';

interface FormState {
    email: string;
    password: string;
}

interface FormErrors {
    email?: string;
    password?: string;
    general?: string;
}

const LoginPage: React.FC = () => {
    const { login } = useAuth();
    const { toast } = useToast();
    const navigate = useNavigate();

    const [form, setForm] = useState<FormState>({ email: '', password: '' });
    const [errors, setErrors] = useState<FormErrors>({});

    const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [key]: e.target.value }));
        setErrors({});
    };

    const submit = () => {
        const e: FormErrors = {};
        if (!form.email.trim()) e.email = 'Vui lòng nhập email';
        if (!form.password) e.password = 'Vui lòng nhập mật khẩu';

        if (Object.keys(e).length) {
            setErrors(e);
            return;
        }

        const user = loginUser(form.email, form.password);
        if (!user) {
            setErrors({ general: 'Email hoặc mật khẩu không đúng' });
            return;
        }

        login({ email: user.email });
        toast(`Chào mừng trở lại, ${user.email.split('@')[0]} ✓`, 'success');
        navigate('/');
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-title">ĐĂNG NHẬP</div>
                <div className="auth-sub">Chào mừng trở lại</div>

                {errors.general && <div className="error-banner">{errors.general}</div>}

                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={set('email')}
                    />
                    {errors.email && <div className="form-error">{errors.email}</div>}
                </div>

                <div className="form-group">
                    <label className="form-label">Mật khẩu</label>
                    <input
                        className={`form-input ${errors.password ? 'error' : ''}`}
                        type="password"
                        placeholder="Mật khẩu"
                        value={form.password}
                        onChange={set('password')}
                        onKeyDown={(e) => e.key === 'Enter' && submit()}
                    />
                    {errors.password && <div className="form-error">{errors.password}</div>}
                </div>

                <button className="form-submit" onClick={submit}>
                    Đăng nhập
                </button>

                <div className="auth-switch">
                    Chưa có tài khoản?{' '}
                    <Link to="/register" className="auth-link">
                        Đăng ký ngay
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;