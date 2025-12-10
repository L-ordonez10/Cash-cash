import Image from "next/image"

export function StepsSection() {
  const steps = [
    {
      icon: "/iconos/Group1.svg",
      title: "Completa los requisitos",
      description:
        "Trae tu vehículo y la documentación requerida a nuestras oficinas. Nuestro equipo verificará que todo esté en orden.",
    },
    {
      icon: "/iconos/hojita.svg",
      title: "Llena Tu Solicitud",
      description:
        "Completa un formulario simple con tus datos personales y sobre el vehículo. Toma menos de 5 minutos.",
    },
    {
      icon: "/iconos/Group32.svg",
      title: "Recibe Tu Dinero",
      description:
        "Una vez aprobada tu solicitud, emitiremos un cheque 'NO NEGOCIABLE' a tu nombre en máximo 3 horas.",
    },
  ]

  return (
    <section
      id="como-funciona"
      className="
        relative 
        bg-white 
        pt-4         /* MUCHÍSIMO MENOS ESPACIO EN MÓVIL */
        pb-10 
        md:pt-16 
        md:pb-24 
        lg:pt-20 
        lg:pb-28
      "
    >
      {/* 🔵 Fondo azul — SOLO EN DESKTOP */}
      <div className="
        pointer-events-none 
        absolute 
        inset-x-0 
        bottom-0 
        h-[260px] 
        hidden         /* OCULTO EN MOVIL */
        md:block       /* VISIBLE DESDE md PARA ARRIBA */
        md:h-[340px] 
        lg:h-[420px] 
        z-0
      ">
        <Image
          src="/imagenes/Maskgroup.webp"
          alt="Fondo cómo funciona"
          fill
          priority
          className="object-cover object-bottom"
        />
      </div>

      {/* CONTENIDO */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid gap-6 md:gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="
                bg-[#EDEDED]
                rounded-2xl
                shadow-lg
                p-5 
                md:p-8
                flex
                items-start
                gap-4 
                min-md:max-lg:flex-col
                md:gap-6
                hover:shadow-xl
                transition-shadow
              "
            >
              {/* ICONO */}
              <div className="w-14 md:max-w-[150px] xl:w-[150px] flex items-center justify-center shrink-0">
                <Image
                  src={step.icon}
                  alt={step.title}
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </div>

              {/* TEXTO */}
              <div className="text-left">
                <h3 className="text-[18px] md:text-[22px] lg:text-[26px] font-bold text-[#363735] mb-2 leading-tight">
                  {step.title}
                </h3>
                <p className="text-[14px] md:text-[15px] lg:text-[16px] text-[#4A4A4A] leading-snug">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
