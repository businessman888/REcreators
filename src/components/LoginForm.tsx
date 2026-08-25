'use client';

import { useState } from 'react';
import { Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div className="w-full max-w-[420px] px-6 sm:px-8 py-8 flex flex-col justify-center min-h-[500px]">
      {/* Brand Header */}
      <div className="mb-8">
        {/* Speed Wing Emblem */}
        <div className="mb-3 flex items-center">
          <svg
            width="42"
            height="26"
            viewBox="0 0 32 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#00C2FF]"
          >
            <path
              d="M0 4.5L14 0L9.5 7.5L20 3L15.5 12L0 4.5Z"
              fill="currentColor"
            />
            <path
              d="M3 12L17 7.5L12.5 15L23 10.5L18.5 19.5L3 12Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Brand Name */}
        <h2 className="text-[#00C2FF] font-bold text-2xl tracking-tight mb-4">
          Runeasy
        </h2>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0D0D0D] tracking-tight">
          RunEasy Creators
        </h1>
      </div>

      {isSubmitted ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="text-lg font-bold text-emerald-900">
            Login realizado com sucesso!
          </h3>
          <p className="text-sm text-emerald-700">
            Bem-vindo(a) à plataforma RunEasy Creators.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="mt-2 text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 transition-colors"
          >
            Voltar para o formulário
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* EMAIL field */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-[11px] font-bold tracking-wider text-gray-700 uppercase"
            >
              EMAIL
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-3.5 pointer-events-none text-gray-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@exemplo.com"
                className="w-full pl-10 pr-4 py-3 bg-[#F9FAFB] border border-gray-200 rounded-md text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00C2FF] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* SENHA field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-[11px] font-bold tracking-wider text-gray-700 uppercase"
              >
                SENHA
              </label>
              <a
                href="#esqueci-minha-senha"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Instruções para redefinição de senha serão enviadas para o seu e-mail.');
                }}
                className="text-xs font-semibold text-gray-800 hover:text-[#00C2FF] transition-colors"
              >
                Esqueci minha senha
              </a>
            </div>
            <div className="relative flex items-center">
              <div className="absolute left-3.5 pointer-events-none text-gray-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#F9FAFB] border border-gray-200 rounded-md text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00C2FF] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-6 bg-black hover:bg-gray-900 active:bg-gray-950 text-white text-sm font-semibold rounded-md flex items-center justify-center space-x-2 transition-colors duration-200 shadow-sm cursor-pointer disabled:opacity-75"
          >
            <span>{isLoading ? 'Entrando...' : 'Entrar'}</span>
            {!isLoading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>
      )}
    </div>
  );
}
