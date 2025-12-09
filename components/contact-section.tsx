"use client"

import type React from "react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import Link from "next/link"

export function ContactSection() {
  const [vehicleType, setVehicleType] = useState<string | undefined>()
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    const nombre = (formData.get("nombre") || "").toString().trim()
    const telefono = (formData.get("telefono") || "").toString().trim()
    const email = (formData.get("email") || "").toString().trim()
    const mensaje = (formData.get("mensaje") || "").toString().trim()

    if (!nombre || !telefono) {
      alert("Por favor completa al menos tu nombre y teléfono.")
      return
    }

    setSubmitting(true)

    // 👉 Aquí se dispara el evento para Google Tag Manager / Google Ads (sin backend)
    if (typeof window !== "undefined") {
      ;(window as any).dataLayer = (window as any).dataLayer || []
      ;(window as any).dataLayer.push({
        event: "cashcash_form_submit", // nombre que usa tu trigger en GTM
        formName: "contacto_cashcash",
        nombre,
        telefono,
        email,
        vehiculo: vehicleType || "",
        mensaje,
      })
    }

    alert("¡Tu solicitud fue enviada correctamente! Pronto nos pondremos en contacto contigo.")

    form.reset()
    setVehicleType(undefined)
    setSubmitting(false)
  }

  return (
    <section className="pt-20 pb-20 bg-[#FF6C00]" id="contacto">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* LEFT SIDE */}
          <div className="text-white">
            <h2 className="text-3xl md:text-[45px] lg:text-[70px] font-bold mb-4 leading-tight">
              ¿Necesitas
              <br />
              dinero rápido?
            </h2>

            <p className="mb-1 font-semibold text-[18px] lg:text-[20px]">Ponte en contacto hoy.</p>
            <p className="mb-8 opacity-90 text-[18px] lg:text-[20px]">
              Nuestro equipo responde en menos de una hora.
            </p>

            {/* CONTACT BOXES */}
            <div className="space-y-4">
              {/* Caja 1 */}
              <Link
                href="tel:+50222274546"
                className="flex items-center gap-4 bg-[#EFEFEF] rounded-xl p-4 cursor-pointer hover:bg-[#e2e2e2] transition"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center">
                  <Image src="/iconos/telefono.svg" alt="Teléfono" width={24} height={24} />
                </div>

                <div>
                  <p className="font-semibold text-[#363735] text-[20px]">Llamada Directa</p>
                  <p className="text-[#363735] text-[18px]">+502 2227-4546</p>
                </div>
              </Link>

              {/* Caja 2 */}
              <Link
                href="https://wa.me/50222274549?text=Hola,%20me%20puedes%20brindar%20más%20información%20sobre%20los%20requisitos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#EFEFEF] rounded-xl p-4 cursor-pointer hover:bg-[#e2e2e2] transition"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center">
                  <Image src="/iconos/whatsapp.svg" alt="WhatsApp" width={24} height={24} />
                </div>

                <div>
                  <p className="font-semibold text-[#363735] text-[20px]">WhatsApp</p>
                  <p className="text-[#363735] text-[18px]">+502 2227-4549</p>
                </div>
              </Link>

              {/* Caja 3 – Email */}
              <Link
                href="mailto:ventas@cashcash.com.gt"
                className="flex items-center gap-4 bg-[#EFEFEF] rounded-xl p-4 cursor-pointer hover:bg-[#e2e2e2] transition"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center">
                  <Image src="/iconos/icon.svg" alt="Email" width={24} height={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#363735] text-[20px]">Email</p>
                  <p className="text-[#363735] text-[18px]">ventas@cashcash.com.gt</p>
                </div>
              </Link>

              {/* Caja 4 – Waze */}
              <Link
                href="https://waze.com/ul?q=Calzada%20Atanasio%20Tzul%2019-97%20Zona%2012%20El%20Cortijo%20Guatemala"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#EFEFEF] rounded-xl p-4 cursor-pointer hover:bg-[#e2e2e2] transition"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center">
                  <Image src="/iconos/iconubi.svg" alt="Ubicación" width={24} height={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#363735] text-[20px]">Ubicación</p>
                  <p className="text-[#363735] text-[18px]">Calzada Atanasio Tzul 19-97</p>
                  <p className="text-[#363735]/80 text-[14px]">Zona 12, El Cortijo, Guatemala</p>
                </div>
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="bg-background rounded-2xl p-8 shadow-xl">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div>
                <Label htmlFor="nombre" className="text-foreground mb-2 md:text-[18px] lg:text-[20px]">
                  Nombre completo *
                </Label>
                <Input id="nombre" name="nombre" placeholder="Tu nombre" className="mt-1" required />
              </div>

              <div>
                <Label htmlFor="telefono" className="text-foreground mb-2 md:text-[18px] lg:text-[20px]">
                  Teléfono *
                </Label>
                <Input
                  id="telefono"
                  name="telefono"
                  placeholder="+ 502 5XXX-XXXX"
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground mb-2 md:text-[18px] lg:text-[20px]">
                  Email
                </Label>
                <Input id="email" name="email" type="email" placeholder="tu@email.com" className="mt-1" />
              </div>

              <div>
                <Label htmlFor="vehiculo" className="text-foreground mb-3 md:text-[18px] lg:text-[20px]">
                  Tipo de vehículo
                </Label>
                <Select onValueChange={setVehicleType}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Selecciona..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedan">Sedán</SelectItem>
                    <SelectItem value="suv">SUV</SelectItem>
                    <SelectItem value="pickup">Pickup</SelectItem>
                    <SelectItem value="van">Van</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="mensaje" className="text-foreground mb-3 md:text-[18px] lg:text-[20px]">
                  Mensaje
                </Label>
                <Textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder="Cuéntanos más sobre tu situación..."
                  className="mt-1 h-30"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#1A9CD9] hover:bg-[#EA580C] text-white rounded py-6 text-[20px] font-semibold mt-3"
                disabled={submitting}
              >
                {submitting ? "Enviando..." : "Enviar Solicitud"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
