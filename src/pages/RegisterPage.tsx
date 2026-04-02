import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { registerUser } from '../utils/storage';

interface FormState {
    email: string;
    password: string;
    confirm: string;
}

interface FormErrors {
    email?: string;
    password?: string;
    confirm?: string;
}

const RegisterPage: React.FC = () => {
    const { toast } = useToast();
    const navigate = useNavigate();

    const [form, setForm] = useState<FormState>({ email: '', password: '', confirm: '' });
    const [errors, setErrors] = useState<FormErrors>({});

    const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [key]: e.target.value }));
        setErrors((prev) => ({ ...prev, [key]: '' }));
    };

    const validate = (): FormErrors => {
        const e: FormErrors = {};
        if (!form.email.trim()) {
            e.email = 'Vui lòng nhập email';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            e.email = 'Email không hợp lệ';
        }

        if (!form.password) {
            e.password = 'Vui lòng nhập mật khẩu';
        } else if (form.password.length < 6) {
            e.password = 'Mật khẩu phải ít nhất 6 ký tự';
        }

        if (!form.confirm) {
            e.confirm = 'Vui lòng xác nhận mật khẩu';
        } else if (form.password !== form.confirm) {
            e.confirm = 'Mật khẩu không khớp';
        }

        return e;
    };

    const submit = () => {
        const errs = validate();
        if (Object.keys(errs).length) {
            setErrors(errs);
            return;
        }

        const success = registerUser(form.email, form.password);
        if (!success) {
            setErrors({ email: 'Email này đã được đăng ký' });
            return;
        }

        toast('Đăng ký thành công! Vui lòng đăng nhập ✓', 'success');
        setTimeout(() => navigate('/login'), 1000);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-title">ĐĂNG KÝ</div>
                <div className="auth-sub">Tạo tài khoản để lưu video yêu thích</div>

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
                        placeholder="Ít nhất 6 ký tự"
                        value={form.password}
                        onChange={set('password')}
                    />
                    {errors.password && <div className="form-error">{errors.password}</div>}
                </div>

                <div className="form-group">
                    <label className="form-label">Xác nhận mật khẩu</label>
                    <input
                        className={`form-input ${errors.confirm ? 'error' : ''}`}
                        type="password"
                        placeholder="Nhập lại mật khẩu"
                        value={form.confirm}
                        onChange={set('confirm')}
                        onKeyDown={(e) => e.key === 'Enter' && submit()}
                    />
                    {errors.confirm && <div className="form-error">{errors.confirm}</div>}
                </div>

                <button className="form-submit" onClick={submit}>
                    Tạo tài khoản
                </button>

                <div className="auth-switch">
                    Đã có tài khoản?{' '}
                    <Link to="/login" className="auth-link">
                        Đăng nhập
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;