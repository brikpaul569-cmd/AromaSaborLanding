import type { Torta, Trabajo } from "./types"

export const tortasArtesanales: Torta[] = [
  {
    nombre: "Red Velvet Premium",
    precio: "$75.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Exquisita torta red velvet con frosting de queso crema y decoración artesanal",
    categoria: "Clásica",
  },
  {
    nombre: "Cheesecake Frutos Rojos",
    precio: "$68.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Cremoso cheesecake con coulis de frutos del bosque y base de galleta",
    categoria: "Gourmet",
  },
  {
    nombre: "Chocolate Rosa Elegante",
    precio: "$82.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Delicada torta de chocolate con ganache rosa y decoración floral",
    categoria: "Premium",
  },
  {
    nombre: "Naked Cake Vainilla",
    precio: "$65.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Torta estilo naked con crema de vainilla y frutos frescos",
    categoria: "Natural",
  },
  {
    nombre: "Tres Leches Artesanal",
    precio: "$58.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Clásica tres leches con toque gourmet y decoración especial",
    categoria: "Tradicional",
  },
  {
    nombre: "Torta Arcoíris",
    precio: "$78.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Colorida torta de capas con crema de mantequilla y sorpresa interior",
    categoria: "Especial",
  },
  {
    nombre: "Black Forest Premium",
    precio: "$85.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Selva negra gourmet con cerezas frescas y chocolate belga",
    categoria: "Premium",
  },
  {
    nombre: "Lemon Drizzle Cake",
    precio: "$62.000",
    imagen: "/placeholder.svg?height=400&width=300",
    descripcion: "Torta de limón con glaseado cítrico y decoración fresca",
    categoria: "Cítrica",
  },
]

export const trabajosRealizados: Trabajo[] = [
  {
    titulo: "Boda Jardín Secreto",
    tipo: "video",
    media: "/placeholder.svg?height=300&width=400",
    descripcion: "Catering completo para 150 personas con menú gourmet",
    fecha: "Diciembre 2023",
  },
  {
    titulo: "Evento Corporativo Tech",
    tipo: "imagen",
    media: "/placeholder.svg?height=300&width=400",
    descripcion: "Buffet saludable para empresa tecnológica",
    fecha: "Noviembre 2023",
  },
  {
    titulo: "Cumpleaños Temático",
    tipo: "video",
    media: "/placeholder.svg?height=300&width=400",
    descripcion: "Torta personalizada y mesa dulce completa",
    fecha: "Octubre 2023",
  },
  {
    titulo: "Graduación Familiar",
    tipo: "imagen",
    media: "/placeholder.svg?height=300&width=400",
    descripcion: "Catering íntimo con opciones veganas",
    fecha: "Septiembre 2023",
  },
  {
    titulo: "Lanzamiento Producto",
    tipo: "video",
    media: "/placeholder.svg?height=300&width=400",
    descripcion: "Catering premium para evento de marca",
    fecha: "Agosto 2023",
  },
  {
    titulo: "Aniversario Empresarial",
    tipo: "imagen",
    media: "/placeholder.svg?height=300&width=400",
    descripcion: "Buffet gourmet para celebración corporativa",
    fecha: "Julio 2023",
  },
]
