import LoginForm from '@/components/LoginForm';

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col md:flex-row bg-[#F7F7F7]">
      {/* Left Visual Section (Runner Banner) */}
      <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-screen flex flex-col justify-end p-8 sm:p-12 lg:p-16 overflow-hidden bg-gray-200">
        {/* Background Runner Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat filter grayscale contrast-105 brightness-95"
          style={{ backgroundImage: "url('/runner-bg.png')" }}
          aria-hidden="true"
        />

        {/* Subtle Bottom Overlay Gradient for Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-100/90 via-gray-100/40 to-transparent md:from-gray-100/80 md:to-transparent" />

        {/* Hero Text Content */}
        <div className="relative z-10 max-w-lg space-y-3 mt-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B0B0B] leading-[1.15] tracking-tight">
            Transforme sua <br className="hidden sm:inline" />
            influência em novos <br className="hidden sm:inline" />
            corredores.
          </h1>
          <p className="text-sm sm:text-base text-gray-700 font-medium tracking-normal">
            Crie. Inspire. Gere impacto. Cresça com a RunEasy.
          </p>
        </div>
      </div>

      {/* Right Authentication Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-[#F9FAFB] p-4 sm:p-8 lg:p-12 min-h-[500px] md:min-h-screen">
        <LoginForm />
      </div>
    </main>
  );
}
