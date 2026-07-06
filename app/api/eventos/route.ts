import { NextResponse } from "next/server"
import { getSupabase } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const supabase = getSupabase()
    if (!supabase) {
      return NextResponse.json({ error: "Supabase no configurado" }, { status: 503 })
    }

    const { data, error } = await supabase
      .from("eventos")
      .select("*")
      .eq("activo", true)
      .order("orden", { ascending: true })

    if (error) {
      console.error("Error fetching eventos:", error)
      return NextResponse.json({ error: "Error al obtener eventos" }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (err) {
    console.error("Unexpected error fetching eventos:", err)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
