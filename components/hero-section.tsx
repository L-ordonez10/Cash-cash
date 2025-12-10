import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden"
    >
      {/* IMAGEN DE FONDO */}
      <div className="absolute inset-0 z-0 max-[420px]:w-[230%] max-[420px]:ml-[-120%] min-[420px]:max-sm:w-[180%]  min-[420px]:max-sm:ml-[-70%]">
        <Image
          src="/imagenes/banner.webp"
          alt="Préstamos por tu vehículo"
          fill
          priority
          className="object-cover max-sm:object-fill"
        />
      </div>

      {/* OVERLAY OSCURO */}
      <div className="absolute inset-0 bg-black/40 max-sm:bg-black/50 z-10" />

      {/* CONTENIDO */}
      <div className="relative z-20">
        <div className="container mx-auto px-4 min-h-[520px] md:min-h-[650px] lg:min-h-[760px] flex items-center">
          <div className="max-w-2xl text-white text-center md:text-left">
            <h1 className="text-[30px] md:text-[44px] lg:text-[72px] font-bold leading-tight mb-4 md:mb-6">
              Te damos
              <br />
              dinero rápido
              <br />
              por tu carro.
            </h1>

            <p className="text-[16px] md:text-[20px] lg:text-[24px] mb-2 md:mb-3 opacity-90">
              Obtén préstamos inmediatos
              <br />
              sin papeleo complicado.
            </p>

            <p className="text-[16px] md:text-[20px] lg:text-[22px] font-semibold mb-6 md:mb-8">
              Aprobación garantizada en 3 horas.
            </p>

            <div className="flex justify-center md:justify-start">
              <Button
                asChild
                className="bg-[#FF6C00] hover:bg-[#EA580C] text-white text-[18px] md:text-[20px] lg:text-[22px] px-8 md:px-10 py-4 md:py-5 font-semibold shadow-lg rounded-[12px]"
              >
                <Link href="#contacto">
                  ¡Solicita ahora!
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
