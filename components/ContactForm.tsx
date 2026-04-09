"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter ao menos 2 caracteres"),
  email: z.string().email("Email invalido"),
  phone: z
    .string()
    .min(10, "Telefone deve ter ao menos 10 digitos")
    .regex(/^[\d\s()+-]+$/, "Formato de telefone invalido"),
  message: z.string().min(10, "Mensagem deve ter ao menos 10 caracteres"),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactForm({
  propertyTitle,
  propertyId,
}: {
  propertyTitle?: string
  propertyId?: string
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      message: propertyTitle
        ? `Ola, tenho interesse no imovel "${propertyTitle}". Gostaria de mais informacoes.`
        : "",
    },
  })

  async function onSubmit(data: ContactFormData) {
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, propertyId, propertyTitle }),
      })
      if (!res.ok) throw new Error("Erro ao enviar")
      setStatus("success")
      reset()
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <CheckCircle className="size-10 text-emerald-600" />
        <p className="text-lg font-medium text-brand-dark">Mensagem enviada!</p>
        <p className="text-sm text-brand-muted">
          Retornaremos em ate 2 horas em dias uteis.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm text-brand-accent transition-opacity hover:opacity-80"
        >
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div>
        <input
          {...register("name")}
          type="text"
          placeholder="Nome completo"
          className="w-full border border-brand-dark/15 bg-white px-4 py-3 text-sm text-brand-dark transition-colors duration-300 placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className="w-full border border-brand-dark/15 bg-white px-4 py-3 text-sm text-brand-dark transition-colors duration-300 placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("phone")}
          type="tel"
          placeholder="(11) 99999-9999"
          className="w-full border border-brand-dark/15 bg-white px-4 py-3 text-sm text-brand-dark transition-colors duration-300 placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none"
        />
        {errors.phone && (
          <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="Sua mensagem..."
          className="w-full resize-none border border-brand-dark/15 bg-white px-4 py-3 text-sm text-brand-dark transition-colors duration-300 placeholder:text-brand-muted/60 focus:border-brand-accent focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 text-sm text-red-500">
          <AlertCircle className="size-4" />
          Erro ao enviar. Tente novamente.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex items-center justify-center gap-2 bg-brand-accent py-3.5 text-sm font-medium tracking-wide text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-60"
      >
        {status === "loading" ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Send className="size-4" />
        )}
        {status === "loading" ? "Enviando..." : "Solicitar Informacoes"}
      </button>
    </form>
  )
}
