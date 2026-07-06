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
      .from("productos")
      .select("*")
      .eq("activo", true)
      .order("categoria", { ascending: true })

    if (error) {
      console.error("Error fetching productos:", error)
      return NextResponse.json({ error: "Error al obtener productos" }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (err) {
    console.error("Unexpected error fetching productos:", err)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
