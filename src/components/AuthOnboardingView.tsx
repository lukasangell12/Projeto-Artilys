import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Lock,
  Mail,
  MapPin,
  Package,
  Palette,
  ShoppingBag,
  User,
  GraduationCap,
} from 'lucide-react';
import { UserProfile, UserRole } from '../types/artlys';
import { ArtilysLogo } from './ArtilysLogo';

interface AuthOnboardingViewProps {
  onCompleteLogin: (role: UserRole) => void;
  onCompleteSignup: (profile: UserProfile) => void;
  onCancelToApp: () => void;
}

type AuthScreen = 'login' | 'step1' | 'step2' | 'step3' | 'success';

function StepIndicator({ current }: { current: 1 | 2 | 3 }) {
  return (
    <div className="flex items-center justify-center gap-3">
      {[1, 2, 3].map((step, idx) => {
        const isCurrent = step === current;
        const isDone = step < current;
        return (
          <React.Fragment key={step}>
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold tabular-nums border transition-colors ${
                isCurrent
                  ? 'bg-[#C84B20] border-[#C84B20] text-white'
                  : isDone
                  ? 'bg-[#1B1815] border-[#1B1815] text-white'
                  : 'bg-[#FAF9F7] border-[#D8D1C7] text-[#5C554E]'
              }`}
            >
              {step}
            </div>
            {idx < 2 && <div className="w-10 h-px bg-[#D8D1C7]" />}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export const AuthOnboardingView: React.FC<AuthOnboardingViewProps> = ({
  onCompleteLogin,
  onCompleteSignup,
  onCancelToApp,
}) => {
  const [screen, setScreen] = useState<AuthScreen>('login');

  // Login state
  const [loginIdentity, setLoginIdentity] = useState('clara@atelieliriodebarro.br');
  const [loginPassword, setLoginPassword] = useState('••••••••');

  // Signup Step 1
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('artesao');

  // Signup Step 2 (Endereço)
  const [cep, setCep] = useState('');
  const [uf, setUf] = useState('PE');
  const [city, setCity] = useState('Recife');
  const [bairro, setBairro] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [complement, setComplement] = useState('');

  // Signup Step 3 (Perfil específico)
  const [storeOrCompany, setStoreOrCompany] = useState('');
  const [specialtyOrPrefs, setSpecialtyOrPrefs] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');

  useEffect(() => {
    if (screen !== 'success') return;
    const timer = window.setTimeout(() => {
      onCompleteLogin(selectedRole);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [screen, selectedRole, onCompleteLogin]);

  const roleTitle =
    selectedRole === 'fornecedor'
      ? 'Fornecedor'
      : selectedRole === 'artesao'
      ? 'Artesão'
      : selectedRole === 'instrutor'
      ? 'Instrutor'
      : 'Consumidor';

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const idLower = loginIdentity.toLowerCase();
    if (idLower.includes('fornec') || idLower.includes('fibra')) {
      onCompleteLogin('fornecedor');
    } else if (idLower.includes('rafael') || idLower.includes('consum')) {
      onCompleteLogin('consumidor');
    } else if (idLower.includes('joao') || idLower.includes('instr')) {
      onCompleteLogin('instrutor');
    } else {
      onCompleteLogin('artesao');
    }
  };

  const handleFinishSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const newProfile: UserProfile = {
      id: `user-custom-${Date.now()}`,
      name: name.trim() || 'Novo Membro Artilys',
      handle: handle.trim().startsWith('@')
        ? handle.trim()
        : `@${(handle.trim() || 'artilys').toLowerCase().replace(/\s+/g, '')}`,
      role: selectedRole,
      roleLabel: roleTitle,
      city: `${city.trim() || 'Recife'}, ${uf.trim() || 'PE'}`,
      specialty:
        specialtyOrPrefs.trim() ||
        (selectedRole === 'fornecedor'
          ? 'Insumos e matérias-primas artesanais'
          : 'Produção artesanal autoral'),
      bio:
        bio.trim() ||
        'Perfil criado na plataforma Artilys para conectar criações e insumos.',
      storeName: storeOrCompany.trim() || undefined,
      yearsActive: 1,
      verified: true,
      followers: 1,
      following: false,
    };
    onCompleteSignup(newProfile);
    setScreen('success');
  };

  if (screen === 'success') {
    return (
      <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center p-6">
        <div className="bg-white border border-[#E5E0D8] rounded-2xl max-w-2xl w-full p-8 sm:p-12 text-center space-y-6">
          <div className="mx-auto w-fit">
            <ArtilysLogo variant="light" size="lg" />
          </div>

          <div className="space-y-2">
            <p className="font-display italic text-2xl text-[#C84B20]">
              Cadastro
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1B1815]">
              CONCLUÍDO
            </h1>
          </div>

          <div className="mx-auto max-w-md bg-[#C84B20] text-white rounded-xl p-6 space-y-2">
            <CheckCircle2 className="w-7 h-7 mx-auto" />
            <p className="text-base font-medium leading-relaxed">
              Em alguns segundos você será direcionado para a tela principal da
              plataforma.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onCompleteLogin(selectedRole)}
              className="px-6 py-2.5 rounded-lg bg-[#1B1815] hover:bg-[#332E29] text-white text-sm font-semibold transition-colors"
            >
              Ir para a tela principal agora
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] flex flex-col justify-center p-4 sm:p-8">
      <div className="max-w-5xl w-full mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onCancelToApp}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C554E] hover:text-[#1B1815]"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar à plataforma
          </button>
          <span className="text-xs text-[#7D746B]">
            Fluxo de Acesso &amp; Cadastro · Artilys
          </span>
        </div>

        {screen === 'login' ? (
          /* TELA DE LOGIN */
          <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 bg-[#F3EFE8] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E5E0D8]">
              <ArtilysLogo variant="light" size="md" />

              {/* Editorial Botanical Lily Mural Illustration matching Figma */}
              <svg
                viewBox="0 0 360 280"
                className="w-full max-w-sm mx-auto my-6"
                aria-hidden="true"
              >
                <rect x="20" y="20" width="320" height="240" rx="12" fill="#FAF9F7" stroke="#E5E0D8" />
                <rect x="44" y="44" width="38" height="16" rx="2" fill="#C84B20" opacity="0.22" />
                <rect x="264" y="56" width="44" height="16" rx="2" fill="#E5E0D8" />
                <rect x="38" y="218" width="46" height="16" rx="2" fill="#C84B20" opacity="0.85" />
                <rect x="260" y="214" width="46" height="16" rx="2" fill="#B85B36" opacity="0.7" />
                {/* Stylized Lily stems & blooms */}
                <path d="M180 230 C176 175, 196 135, 224 95" stroke="#5C554E" strokeWidth="3" fill="none" />
                <path d="M178 195 C140 165, 118 135, 108 102" stroke="#5C554E" strokeWidth="2.5" fill="none" />
                <g transform="translate(224 92)">
                  <path d="M0 -34 C14 -16, 16 12, 0 28 C-16 12, -14 -16, 0 -34 Z" fill="#FFFFFF" stroke="#1B1815" strokeWidth="1.8" />
                  <path d="M0 10 C-24 -6, -34 -22, -26 -30 C-10 -20, 0 -6, 0 10 Z" fill="#FFFFFF" stroke="#1B1815" strokeWidth="1.6" />
                  <path d="M0 10 C24 -6, 34 -22, 26 -30 C10 -20, 0 -6, 0 10 Z" fill="#FFFFFF" stroke="#1B1815" strokeWidth="1.6" />
                  <circle cx="0" cy="-4" r="4" fill="#F37141" />
                </g>
                <g transform="translate(106 102) scale(0.8)">
                  <path d="M0 -34 C14 -16, 16 12, 0 28 C-16 12, -14 -16, 0 -34 Z" fill="#FFFFFF" stroke="#1B1815" strokeWidth="1.8" />
                  <path d="M0 10 C-24 -6, -34 -22, -26 -30 C-10 -20, 0 -6, 0 10 Z" fill="#FFFFFF" stroke="#1B1815" strokeWidth="1.6" />
                  <path d="M0 10 C24 -6, 34 -22, 26 -30 C10 -20, 0 -6, 0 10 Z" fill="#FFFFFF" stroke="#1B1815" strokeWidth="1.6" />
                  <circle cx="0" cy="-4" r="4" fill="#F37141" />
                </g>
                {/* Artisan figure on studio ladder */}
                <path d="M156 238 L168 156 L186 156 L198 238" stroke="#C84B20" strokeWidth="3.5" fill="none" />
                <line x1="162" y1="184" x2="191" y2="184" stroke="#C84B20" strokeWidth="2.5" />
                <line x1="160" y1="208" x2="194" y2="208" stroke="#C84B20" strokeWidth="2.5" />
                <circle cx="177" cy="122" r="9" fill="#1B1815" />
                <rect x="167" y="132" width="20" height="28" rx="4" fill="#FFFFFF" stroke="#1B1815" strokeWidth="1.6" />
                <rect x="169" y="160" width="7" height="32" fill="#1B1815" />
                <rect x="178" y="160" width="7" height="32" fill="#1B1815" />
              </svg>

              <p className="text-xs text-[#5C554E] leading-relaxed">
                Conectando artesãos, consumidores, fornecedores e instrutores em
                uma única vitrine digital.
              </p>
            </div>

            <div className="md:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-6">
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#1B1815]">
                  Entrar no <span className="text-[#C84B20]">Arti</span>lys
                </h1>
                <p className="text-sm text-[#5C554E] mt-1">
                  Acesse sua vitrine, agenda de encomendas e mensagens.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Nome de usuário ou email
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#7D746B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={loginIdentity}
                      onChange={(e) => setLoginIdentity(e.target.value)}
                      placeholder="Digite aqui"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F5F3EE] border border-[#E2DDD4] rounded-full focus:outline-none focus:border-[#C84B20]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Senha
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#7D746B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Digite aqui"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F5F3EE] border border-[#E2DDD4] rounded-full focus:outline-none focus:border-[#C84B20]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors"
                  >
                    Entrar
                  </button>
                </div>
              </form>

              <div className="text-center text-xs text-[#5C554E]">
                Novo usuário?{' '}
                <button
                  type="button"
                  onClick={() => setScreen('step1')}
                  className="font-semibold text-[#C84B20] hover:underline"
                >
                  Crie sua conta
                </button>
              </div>

              <div className="pt-4 border-t border-[#F1EDE6] space-y-2">
                <p className="text-[11px] text-[#7D746B]">
                  Acesso rápido para demonstração:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onCompleteLogin('artesao')}
                    className="px-3 py-1.5 rounded-md bg-[#FAF9F7] border border-[#DED8CE] hover:border-[#C84B20] text-xs font-medium text-[#1B1815]"
                  >
                    Entrar como Artesã
                  </button>
                  <button
                    type="button"
                    onClick={() => onCompleteLogin('fornecedor')}
                    className="px-3 py-1.5 rounded-md bg-[#FAF9F7] border border-[#DED8CE] hover:border-[#C84B20] text-xs font-medium text-[#1B1815]"
                  >
                    Entrar como Fornecedor
                  </button>
                  <button
                    type="button"
                    onClick={() => onCompleteLogin('consumidor')}
                    className="px-3 py-1.5 rounded-md bg-[#FAF9F7] border border-[#DED8CE] hover:border-[#C84B20] text-xs font-medium text-[#1B1815]"
                  >
                    Entrar como Consumidor
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ONBOARDING 3 ETAPAS */
          <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            {/* Left Colored Form Panel (in our Charcoal-Terracotta palette) */}
            <div className="md:col-span-6 bg-[#241E1B] text-[#FAF9F7] p-8 sm:p-10 space-y-5">
              {screen === 'step1' && (
                <form
                  id="step1-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setScreen('step2');
                  }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[#EAE4DC]">
                      Nome
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#7D746B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Digite seu nome completo"
                        className="w-full pl-10 pr-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[#EAE4DC]">
                      Nome de Usuário
                    </label>
                    <div className="relative">
                      <span className="text-xs font-semibold text-[#7D746B] absolute left-3.5 top-1/2 -translate-y-1/2">
                        @
                      </span>
                      <input
                        required
                        type="text"
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        placeholder="Digite seu nome de usuário"
                        className="w-full pl-9 pr-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[#EAE4DC]">
                      E-mail
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#7D746B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Digite seu e-mail"
                        className="w-full pl-10 pr-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[#EAE4DC]">
                      Senha
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#7D746B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        required
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Digite sua senha"
                        className="w-full pl-10 pr-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <p className="text-xs font-medium text-center text-[#EAE4DC]">
                      Escolha uma opção de perfil
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(
                        [
                          { role: 'fornecedor', label: 'Fornecedor', Icon: Package },
                          { role: 'artesao', label: 'Artesão', Icon: Palette },
                          { role: 'consumidor', label: 'Consumidor', Icon: ShoppingBag },
                          { role: 'instrutor', label: 'Instrutor', Icon: GraduationCap },
                        ] as const
                      ).map(({ role, label, Icon }) => {
                        const active = selectedRole === role;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() => setSelectedRole(role)}
                            className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'bg-[#C84B20] border-[#F37141] text-white'
                                : 'bg-[#FAF9F7] border-transparent text-[#1B1815] hover:bg-[#EFECE6]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </form>
              )}

              {screen === 'step2' && (
                <form
                  id="step2-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setScreen('step3');
                  }}
                  className="space-y-3.5"
                >
                  <h2 className="font-display text-xl font-semibold">
                    Endereço
                  </h2>
                  <div className="space-y-1">
                    <label className="text-xs text-[#EAE4DC]">CEP</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#7D746B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={cep}
                        onChange={(e) => setCep(e.target.value)}
                        placeholder="Digite seu CEP"
                        className="w-full pl-10 pr-3 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs text-[#EAE4DC]">Estado (UF)</label>
                      <input
                        type="text"
                        value={uf}
                        onChange={(e) => setUf(e.target.value)}
                        placeholder="PE"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-[#EAE4DC]">Cidade</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Recife"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-[#EAE4DC]">Bairro</label>
                    <input
                      type="text"
                      value={bairro}
                      onChange={(e) => setBairro(e.target.value)}
                      placeholder="Digite seu bairro"
                      className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2 space-y-1">
                      <label className="text-xs text-[#EAE4DC]">Logradouro</label>
                      <input
                        type="text"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        placeholder="Ex.: Rua, Avenida"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-[#EAE4DC]">Número</label>
                      <input
                        type="text"
                        value={number}
                        onChange={(e) => setNumber(e.target.value)}
                        placeholder="Nº"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-[#EAE4DC]">Complemento</label>
                    <input
                      type="text"
                      value={complement}
                      onChange={(e) => setComplement(e.target.value)}
                      placeholder="Ex.: Bloco A, Sala 202"
                      className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                    />
                  </div>
                </form>
              )}

              {screen === 'step3' && (
                <form
                  id="step3-form"
                  onSubmit={handleFinishSignup}
                  className="space-y-4"
                >
                  {selectedRole !== 'consumidor' && (
                    <div className="space-y-1">
                      <label className="text-xs text-[#EAE4DC]">
                        {selectedRole === 'fornecedor'
                          ? 'Nome da Empresa / Negócio ou Marca'
                          : selectedRole === 'instrutor'
                          ? 'Nome da Oficina ou Escola'
                          : 'Nome da loja'}
                      </label>
                      <input
                        type="text"
                        value={storeOrCompany}
                        onChange={(e) => setStoreOrCompany(e.target.value)}
                        placeholder="Digite o nome comercial"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                      />
                    </div>
                  )}

                  {selectedRole === 'fornecedor' ? (
                    <div className="space-y-1">
                      <label className="text-xs text-[#EAE4DC]">
                        Número de telefone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(81) 99999-9999"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full tabular-nums"
                      />
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <label className="text-xs text-[#EAE4DC]">
                        {selectedRole === 'consumidor'
                          ? 'Preferências de artesanato'
                          : 'Categoria principal'}
                      </label>
                      <input
                        type="text"
                        value={specialtyOrPrefs}
                        onChange={(e) => setSpecialtyOrPrefs(e.target.value)}
                        placeholder="Ex.: Cerâmica, macramê, biojoias..."
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs text-[#EAE4DC]">Biografia</label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Conte sua história e especialidade..."
                      className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-2xl"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs text-[#EAE4DC]">
                      Foto de Perfil
                    </span>
                    <div className="w-16 h-16 rounded-full bg-[#FAF9F7] text-[#1B1815] flex items-center justify-center border-2 border-[#C84B20]">
                      <Camera className="w-6 h-6" />
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Right Stepper & Action Panel */}
            <div className="md:col-span-6 p-8 sm:p-12 flex flex-col justify-between items-center text-center bg-white">
              <ArtilysLogo variant="light" size="sm" />

              <div className="space-y-6 my-8 w-full max-w-sm">
                <StepIndicator
                  current={screen === 'step1' ? 1 : screen === 'step2' ? 2 : 3}
                />

                <div className="space-y-2">
                  <h1 className="font-display text-2xl font-semibold text-[#1B1815]">
                    {screen === 'step1'
                      ? 'Criação de Conta'
                      : screen === 'step2'
                      ? `Endereço do ${roleTitle}`
                      : `Criação do Perfil ${roleTitle}`}
                  </h1>
                  <p className="text-sm text-[#5C554E]">
                    {screen === 'step1'
                      ? 'Defina seus dados de acesso e escolha como deseja atuar na comunidade.'
                      : screen === 'step2'
                      ? 'Informe sua localização para aproximar entregas e fornecedores regionais.'
                      : 'Personalize sua vitrine ou perfil de interesses na Artilys.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full max-w-xs">
                <button
                  type="button"
                  onClick={() =>
                    setScreen(
                      screen === 'step1'
                        ? 'login'
                        : screen === 'step2'
                        ? 'step1'
                        : 'step2'
                    )
                  }
                  className="px-4 py-2.5 rounded-full border border-[#DED8CE] text-sm font-medium text-[#5C554E] hover:text-[#1B1815]"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  form={
                    screen === 'step1'
                      ? 'step1-form'
                      : screen === 'step2'
                      ? 'step2-form'
                      : 'step3-form'
                  }
                  className="flex-1 py-2.5 rounded-full bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors"
                >
                  {screen === 'step3' ? 'Concluir Cadastro' : 'Próximo'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
