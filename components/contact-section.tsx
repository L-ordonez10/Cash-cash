"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

/* HUBSPOT CONFIG */
const HUBSPOT_PORTAL_ID = "50779749"
const HUBSPOT_FORM_ID = "58aca40d-ef72-4dc5-aee6-cbea2e274259"

export function ContactSection() {
  const [vehicleType, setVehicleType] = useState<string>("")
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    const form = e.currentTarget
    const formData = new FormData(e.currentTarget)

    const nombre = String(formData.get("nombre") || "").trim()
    const telefono = String(formData.get("telefono") || "").trim()
    const email = String(formData.get("email") || "").trim()
    const mensaje = String(formData.get("mensaje") || "").trim()

    if (!nombre || !telefono) {
      alert("Por favor completa al menos tu nombre y teléfono.")
      return
    }

    setSubmitting(true)

    try {
      const hutk =
        document.cookie
          .split("; ")
          .find((c) => c.startsWith("hubspotutk="))
          ?.split("=")[1] || ""

      /* ================================
         BUILD FIELDS (NO EMPTY VALUES)
      ================================ */
      const fields: { name: string; value: string }[] = [
        { name: "firstname", value: nombre },
        { name: "phone", value: telefono },
      ]

      if (email) {
        fields.push({ name: "email", value: email })
      }

      if (vehicleType) {
        fields.push({ name: "tipo_de_vehiculo", value: vehicleType })
      }

      if (mensaje) {
        fields.push({ name: "mensaje_del_cliente", value: mensaje })
      }

      const payload = {
        fields,
        context: {
          pageUri: window.location.href,
          pageName: "CashCash - Contacto",
          ...(hutk ? { hutk } : {}),
        },
      }

      const res = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      )

      if (!res.ok) {
        const err = await res.text()
        console.error("HubSpot error:", err)
        alert("No se pudo enviar el formulario.")
        return
      }

      /* ================================
         GTM EVENT (SAFE)
      ================================ */
      if (typeof window !== "undefined" && window.dataLayer) {
        window.dataLayer.push({
          event: "cashcash_form_submit",
          formName: "contacto_cashcash",
          nombre,
          telefono,
          email,
          vehiculo: vehicleType,
          mensaje,
        })
      }

      alert("¡Tu solicitud fue enviada correctamente!")
      form.reset()
      setVehicleType("")
    } catch (error) {
      console.error(error)
      alert("Error enviando el formulario.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="pt-20 pb-20 bg-[#FF6C00]" id="contacto">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* LEFT SIDE (CARDS) */}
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

          {/* RIGHT SIDE - FORM (DISEÑO IGUAL) */}
          <div className="bg-background rounded-2xl p-8 shadow-xl">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div>
                <Label htmlFor="nombre">Nombre completo *</Label>
                <Input id="nombre" name="nombre" required />
              </div>

              <div>
                <Label htmlFor="telefono">Teléfono *</Label>
                <Input id="telefono" name="telefono" required />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" />
              </div>

              <div>
                <Label>Tipo de vehículo</Label>
                <Select value={vehicleType} onValueChange={setVehicleType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona..." />
                  </SelectTrigger>
                  <SelectContent>
                    {/* 🔥 VALORES EXACTOS A HUBSPOT */}
                    <SelectItem value="Sedán">Sedán</SelectItem>
                    <SelectItem value="SUV">SUV</SelectItem>
                    <SelectItem value="Pickup">Pickup</SelectItem>
                    <SelectItem value="Van">Van</SelectItem>
                    <SelectItem value="Otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="mensaje">Mensaje</Label>
                <Textarea id="mensaje" name="mensaje" />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#1A9CD9] text-white py-6 text-lg"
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
