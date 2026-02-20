import React, { useState, useMemo } from 'react';
import { Search, Music, Trophy, Palette, Users, Clock, Calendar, BookOpen, ChevronRight, Heart, Info } from 'lucide-react';

/**
 * ARCHITECTURE NOTE:
 * Estamos usando un "Flat Array" para la data. Esto simplifica el filtrado.
 * Cada objeto tiene un 'id' único (Primary Key) y un 'shift' (Mañana/Tarde).
 */
const INITIAL_WORKSHOPS = [
  // --- TURNO MAÑANA ---
  { id: 1, name: "Piano", instructor: "Prof. William", schedule: "Lun y Mie 9:00 am a 10:45 am", category: "Música", shift: "Mañana" },
  { id: 2, name: "Guitarra Básica", instructor: "Prof. William", schedule: "Lun y Mier 11:00 am a 12:45 pm", category: "Música", shift: "Mañana" },
  { id: 3, name: "Batería Acústica", instructor: "Prof. William", schedule: "Mar y Jue 9:00 am a 10:45 am", category: "Música", shift: "Mañana" },
  { id: 4, name: "Piano", instructor: "Prof. William", schedule: "Mar y Jue 11:00 am a 12:45 pm", category: "Música", shift: "Mañana" },
  { id: 5, name: "Teatro de Mascaras", instructor: "Prof. Narayana", schedule: "Jue 9:15 am a 11:00 am", category: "Arte", shift: "Mañana" },
  { id: 6, name: "Títeres y Animación", instructor: "Prof. Narayana", schedule: "Jue 11:15 am a 1:00 pm", category: "Arte", shift: "Mañana" },
  { id: 7, name: "Violín", instructor: "Prof. Changir", schedule: "Mar y Jue 9:15 am a 11:00 am", category: "Música", shift: "Mañana" },
  { id: 8, name: "Violín", instructor: "Prof. Changir", schedule: "Mar y Jue 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 9, name: "Artes Marciales", instructor: "Prof. Chero", schedule: "Mier y Vie 8:15 am a 10:00 am", category: "Deportes", shift: "Mañana" },
  { id: 10, name: "Artes Marciales", instructor: "Prof. Chero", schedule: "Mier y Vie 10:15 am a 12:00 pm", category: "Deportes", shift: "Mañana" },
  { id: 11, name: "Viola", instructor: "Prof. Carrión", schedule: "Lun y Mie 9:15 am a 11:00 am", category: "Música", shift: "Mañana" },
  { id: 12, name: "Violín", instructor: "Prof. Carrión", schedule: "Lun 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 13, name: "Orquesta de Cámara", instructor: "Prof. Carrión", schedule: "Mie 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 14, name: "Banda de Música", instructor: "Prof. Castillo/Oncoy", schedule: "Lun y Mie 9:15 am a 11:00 am", category: "Música", shift: "Mañana" },
  { id: 15, name: "Banda de Música", instructor: "Prof. Castillo/Oncoy", schedule: "Lun y Mie 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 16, name: "Piano", instructor: "Prof. Honores", schedule: "Mar y Jue 9:15 am a 11:00 am", category: "Música", shift: "Mañana" },
  { id: 17, name: "Piano", instructor: "Prof. Honores", schedule: "Mar y Jue 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 18, name: "Clown", instructor: "Prof. Ccoicca", schedule: "Lun y Mar 11:15 am a 1:00 pm", category: "Arte", shift: "Mañana" },
  { id: 19, name: "Salsa y Bachata", instructor: "Prof. Ccoicca", schedule: "Mie 11:15 am a 1:00 pm", category: "Arte", shift: "Mañana" },
  { id: 20, name: "Manualidades", instructor: "Prof. Llanos", schedule: "Mar 9:15 am a 11:00 am", category: "Arte", shift: "Mañana" },
  { id: 21, name: "Taller de pintura en tela", instructor: "Prof. Llanos", schedule: "Mar 11:15 am a 1:00 pm", category: "Arte", shift: "Mañana" },
  { id: 22, name: "Canto coral", instructor: "Prof. Garrido", schedule: "Mie y Jue 9:15 am a 11:00 am", category: "Música", shift: "Mañana" },
  { id: 23, name: "Coro", instructor: "Prof. Garrido", schedule: "Mie y Jue 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 24, name: "Violonchello", instructor: "Prof. Revoredo", schedule: "Mar 09:15 am a 11:00 am", category: "Música", shift: "Mañana" },
  { id: 25, name: "Bajo Eléctrico", instructor: "Prof. Revoredo", schedule: "Mar 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 26, name: "Guitarra Eléctrica", instructor: "Prof. Salazar", schedule: "Lun y Mie 8:15 am a 10:00 am", category: "Música", shift: "Mañana" },
  { id: 27, name: "Guitarra Eléctrica", instructor: "Prof. Salazar", schedule: "Mar y Jue 8:15 am a 10:00 am", category: "Música", shift: "Mañana" },
  { id: 28, name: "Guitarra Eléctrica", instructor: "Prof. Salazar", schedule: "Lun y Mie 10:15 am a 12:00 pm", category: "Música", shift: "Mañana" },
  { id: 29, name: "Guitarra Eléctrica", instructor: "Prof. Salazar", schedule: "Mar y Jue 10:15 am a 12:00 pm", category: "Música", shift: "Mañana" },
  { id: 30, name: "Técnica Vocal II", instructor: "Prof. Sánchez J.", schedule: "Vie 10:15 am a 12:00 pm", category: "Música", shift: "Mañana" },
  { id: 31, name: "Canto y Solfeo", instructor: "Prof. Rojas", schedule: "Lun y Mar 10:15 am a 12:00 pm", category: "Música", shift: "Mañana" },
  { id: 32, name: "Canto y Solfeo", instructor: "Prof. Rojas", schedule: "Lun y Mar 12:15 pm a 1:00 pm", category: "Música", shift: "Mañana" },
  { id: 33, name: "Bisutería y Moda", instructor: "Prof. Silva", schedule: "Lun y Mié 11:00 am a 11:45 am", category: "Arte", shift: "Mañana" },
  { id: 34, name: "Regalos Creativos", instructor: "Prof. Silva", schedule: "Mar y Jue 10:00 am a 11:45 pm", category: "Arte", shift: "Mañana" },
  { id: 35, name: "Básquet", instructor: "Prof. Sinche", schedule: "Lun y Mie 10:15 am a 12:00 pm", category: "Deportes", shift: "Mañana" },
  { id: 36, name: "Futsal", instructor: "Prof. Sinche", schedule: "Mar y Jue 8:15 am a 9:00 am", category: "Deportes", shift: "Mañana" },
  { id: 37, name: "Futsal", instructor: "Prof. Sinche", schedule: "Mar y Jue 9:15 am a 10:00 am", category: "Deportes", shift: "Mañana" },
  { id: 38, name: "Vóley", instructor: "Prof. Sinche", schedule: "Mar y Jue 10:15 am a 11:00 am", category: "Deportes", shift: "Mañana" },
  { id: 39, name: "Vóley", instructor: "Prof. Sinche", schedule: "Mar y Jue 11:15 am a 12:00 pm", category: "Deportes", shift: "Mañana" },
  { id: 40, name: "Gestión Imagen Personal", instructor: "Prof. Vera", schedule: "Lun, Jue y Vie 9:15 am a 10:45 am", category: "Personal", shift: "Mañana" },
  { id: 41, name: "Etiqueta y Proyección Social", instructor: "Prof. Vera", schedule: "Lun y Jue 11:00 am a 12:45 pm", category: "Personal", shift: "Mañana" },
  { id: 42, name: "Vóley", instructor: "Prof. Vernazza", schedule: "Lun, Mie y Vie 9:15 am a 10:00 am", category: "Deportes", shift: "Mañana" },
  { id: 43, name: "Vóley", instructor: "Prof. Vernazza", schedule: "Lun, Mie y Vie 10:15 am a 11:00 am", category: "Deportes", shift: "Mañana" },
  { id: 44, name: "Fútbol", instructor: "Prof. Vernazza", schedule: "Mar y Jue 9:15 am a 10:00 am", category: "Deportes", shift: "Mañana" },
  { id: 45, name: "Fútbol", instructor: "Prof. Vernazza", schedule: "Mar y Jue 10:15 am a 11:00 am", category: "Deportes", shift: "Mañana" },
  { id: 46, name: "Fútbol", instructor: "Prof. Vernazza", schedule: "Mar y Jue 11:15 am a 12:00 pm", category: "Deportes", shift: "Mañana" },
  { id: 47, name: "Fútbol", instructor: "Prof. Vernazza", schedule: "Mar y Jue 12:00 pm a 12:45 pm", category: "Deportes", shift: "Mañana" },
  { id: 48, name: "Futsal", instructor: "Prof. Vernazza", schedule: "Lun, Mie y Vie 11:15 am a 12:00 pm", category: "Deportes", shift: "Mañana" },
  { id: 49, name: "Futsal", instructor: "Prof. Vernazza", schedule: "Lun, Mie y Vie 12:00 pm a 12:45 pm", category: "Deportes", shift: "Mañana" },
  { id: 50, name: "Guitarra Rock", instructor: "Prof. Tovar", schedule: "Mar y Jue 9:00 am a 10:45 am", category: "Música", shift: "Mañana" },
  { id: 51, name: "Guitarra Rock", instructor: "Prof. Tovar", schedule: "Mar y Jue 11:00 am a 12:45 pm", category: "Música", shift: "Mañana" },
  { id: 52, name: "Clarinete y Saxofón", instructor: "Prof. Henostroza", schedule: "Mar y Jue 9:15 am a 11:00 am", category: "Música", shift: "Mañana" },
  { id: 53, name: "Clarinete y Saxofón", instructor: "Prof. Henostroza", schedule: "Mar y Jue 11:15 am a 1:00 pm", category: "Música", shift: "Mañana" },

  // --- TURNO TARDE ---
  { id: 101, name: "Guitarra Básica", instructor: "Prof. William", schedule: "Lun y Mier 12:00 pm a 12:45 pm", category: "Música", shift: "Tarde" },
  { id: 102, name: "Piano", instructor: "Prof. William", schedule: "Mar y Jue 12:00 pm a 12:45 pm", category: "Música", shift: "Tarde" },
  { id: 103, name: "Títeres y Animación", instructor: "Prof. Narayana", schedule: "Jue 12:15 pm a 1:00 pm", category: "Arte", shift: "Tarde" },
  { id: 104, name: "Violín", instructor: "Prof. Changir", schedule: "Lun y Mier 2:15 pm a 4:00 pm", category: "Música", shift: "Tarde" },
  { id: 105, name: "Violín", instructor: "Prof. Changir", schedule: "Lun y Mier 4:15 pm a 6:00 pm", category: "Música", shift: "Tarde" },
  { id: 106, name: "Canto Coral", instructor: "Prof. Alférez", schedule: "Lun 2:15 pm a 4:00 pm", category: "Música", shift: "Tarde" },
  { id: 107, name: "Guitarra", instructor: "Prof. Alférez", schedule: "Mar y Mie 3:15 pm a 04:00 pm", category: "Música", shift: "Tarde" },
  { id: 108, name: "Guitarra", instructor: "Prof. Alférez", schedule: "Lun, Mar y Mie 4:15 pm a 05:00 pm", category: "Música", shift: "Tarde" },
  { id: 109, name: "Guitarra", instructor: "Prof. Alférez", schedule: "Lun 5:15 pm a 6:00 pm", category: "Música", shift: "Tarde" },
  { id: 110, name: "Música Latina", instructor: "Prof. Alférez", schedule: "Mar y Mie 5:15 pm a 7:00 pm", category: "Música", shift: "Tarde" },
  { id: 111, name: "Ajedrez", instructor: "Prof. Canales", schedule: "Mar y Vie 4:15 pm a 6:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 112, name: "Ajedrez", instructor: "Prof. Canales", schedule: "Mar y Vie 6:15 pm a 8:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 113, name: "Viola", instructor: "Prof. Carrión", schedule: "Mar y Jue 2:15 pm a 4:00 pm", category: "Música", shift: "Tarde" },
  { id: 114, name: "Violín", instructor: "Prof. Carrión", schedule: "Mar y Jue 4:15 pm a 6:00 pm", category: "Música", shift: "Tarde" },
  { id: 115, name: "Banda de Música", instructor: "Prof. Castillo/Oncoy/Henostroza", schedule: "Mar y Jue 1:15 pm a 3:00 pm", category: "Música", shift: "Tarde" },
  { id: 116, name: "Banda de Música", instructor: "Prof. Castillo/Oncoy", schedule: "Mar y Jue 3:15 pm a 5:00 pm", category: "Música", shift: "Tarde" },
  { id: 117, name: "Piano", instructor: "Prof. Honores", schedule: "Lun y Mie 3:15 pm a 5:00 pm", category: "Música", shift: "Tarde" },
  { id: 118, name: "Piano", instructor: "Prof. Honores", schedule: "Lun y Mie 5:15 pm a 7:00 pm", category: "Música", shift: "Tarde" },
  { id: 119, name: "Clarinete y Saxofón", instructor: "Prof. Henostroza", schedule: "Lun y Mie 1:15 pm a 3:00 pm", category: "Música", shift: "Tarde" },
  { id: 120, name: "Clarinete y Saxofón", instructor: "Prof. Henostroza", schedule: "Lun y Mie 3:15 pm a 5:00 pm", category: "Música", shift: "Tarde" },
  { id: 121, name: "Manualidades", instructor: "Prof. Llanos", schedule: "Lun 1:15 pm a 3:00 pm", category: "Arte", shift: "Tarde" },
  { id: 122, name: "Pintura en Tela", instructor: "Prof. Llanos", schedule: "Lun 3:15 pm a 5:00 pm", category: "Arte", shift: "Tarde" },
  { id: 123, name: "Manualidades", instructor: "Prof. Llanos", schedule: "Jue 3:15 pm a 5:00 pm", category: "Arte", shift: "Tarde" },
  { id: 124, name: "Urban Dance", instructor: "Prof. Ccoicca", schedule: "Lun 1:15 pm a 3:00 pm", category: "Arte", shift: "Tarde" },
  { id: 125, name: "Clown", instructor: "Prof. Ccoicca", schedule: "Mar 1:15 pm a 3:00 pm", category: "Arte", shift: "Tarde" },
  { id: 126, name: "Danza Contemporánea", instructor: "Prof. Ccoicca", schedule: "Mie 1:15 pm a 3:00 pm", category: "Arte", shift: "Tarde" },
  { id: 127, name: "Coro", instructor: "Prof. Garrido", schedule: "Lun y Mar 2:15 pm a 4:00 pm", category: "Música", shift: "Tarde" },
  { id: 128, name: "Canto coral", instructor: "Prof. Garrido", schedule: "Lun y Mar 4:15 pm a 6:00 pm", category: "Música", shift: "Tarde" },
  { id: 129, name: "Oratoria", instructor: "Prof. De la Torre", schedule: "Mar y Jue 2:30 pm a 4:15 pm", category: "Personal", shift: "Tarde" },
  { id: 130, name: "Teatro", instructor: "Prof. De la Torre", schedule: "Mar y Jue 4:30 pm a 6:15 pm", category: "Arte", shift: "Tarde" },
  { id: 131, name: "Artes Marciales", instructor: "Prof. Nagamine", schedule: "Jue 02:15 pm a 04:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 132, name: "Handball", instructor: "Prof. Nagamine", schedule: "Jue 4:15 pm a 6:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 133, name: "Danzas Internacionales", instructor: "Prof. Ochoa", schedule: "Lun y Mar 2:15 pm a 3:00 pm", category: "Arte", shift: "Tarde" },
  { id: 134, name: "Marinera Norteña", instructor: "Prof. Ochoa", schedule: "Lun y Mar 3:15 pm a 4:00 pm", category: "Arte", shift: "Tarde" },
  { id: 135, name: "Caporales, Morenada y Diablada", instructor: "Prof. Ochoa", schedule: "Lun y Mar 4:15 pm a 6:00 pm", category: "Arte", shift: "Tarde" },
  { id: 136, name: "Artes Marciales", instructor: "Prof. Paucar", schedule: "Lun y Mie 3:15 pm a 05:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 137, name: "Básquet", instructor: "Prof. Paucar", schedule: "Lun 5:15 pm a 7:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 138, name: "Básquet", instructor: "Prof. Paucar", schedule: "Mar y Vie 3:15 pm a 5:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 139, name: "Artes Marciales", instructor: "Prof. Paucar", schedule: "Mar y Vie 5:15 pm a 7:00 pm", category: "Deportes", shift: "Tarde" },
  { id: 140, name: "Violonchello", instructor: "Prof. Revoredo", schedule: "Lun y Mie 12:15 pm a 2:00 pm", category: "Música", shift: "Tarde" },
  { id: 141, name: "Contrabajo", instructor: "Prof. Revoredo", schedule: "Lun y Mie 2:15 pm a 4:00 pm", category: "Música", shift: "Tarde" },
  { id: 142, name: "Bajo Eléctrico", instructor: "Prof. Revoredo", schedule: "Jue 12:15 pm a 2:00 pm", category: "Música", shift: "Tarde" },
  { id: 143, name: "Violonchello", instructor: "Prof. Revoredo", schedule: "Jue 2:15 pm a 4:00 pm", category: "Música", shift: "Tarde" },
  { id: 144, name: "Zumba y Bachata", instructor: "Prof. Sal y Rosas", schedule: "Mie y Vie 5:15 pm a 7:00 pm", category: "Arte", shift: "Tarde" },
  { id: 145, name: "Danzas Andinas", instructor: "Prof. Sal y Rosas", schedule: "Mie y Vie 7:15 pm a 8:00 pm", category: "Arte", shift: "Tarde" },
  { id: 146, name: "Técnica Vocal II (Avanzado)", instructor: "Prof. Sánchez J.", schedule: "Vie 12:15 pm a 2:00 pm", category: "Música", shift: "Tarde" },
  { id: 147, name: "Canto y solfeo", instructor: "Prof. Rojas", schedule: "Mié y Jue 3:15 pm a 5:00 pm", category: "Música", shift: "Tarde" },
  { id: 148, name: "Canto y solfeo", instructor: "Prof. Rojas", schedule: "Mié y Jue 5:15 pm a 6:00 pm", category: "Música", shift: "Tarde" },
  { id: 149, name: "Pintura Decorativa en Madera Tela y Cerámica", instructor: "Prof. Silva", schedule: "Mar y Jue 2:45 pm a 3:30 pm", category: "Arte", shift: "Tarde" },
  { id: 150, name: "Regalos Creativos", instructor: "Prof. Silva", schedule: "Mar y Jue 3:45 pm a 4:30 pm", category: "Arte", shift: "Tarde" },
  { id: 151, name: "Diseño de Carteras", instructor: "Prof. Silva", schedule: "Mar y Jue 4:45 pm a 5:30 pm", category: "Arte", shift: "Tarde" },
  { id: 152, name: "Bisutería y Accesorios de Moda", instructor: "Prof. Silva", schedule: "Mar y Jue 5:45 pm a 6:30 pm", category: "Arte", shift: "Tarde" },
  { id: 153, name: "Fútbol Grupo 1", instructor: "Prof. Urbina", schedule: "Lun, Mie, y Vie 3:50 pm a 4:35 pm", category: "Deportes", shift: "Tarde" },
  { id: 154, name: "Fútbol Grupo 1", instructor: "Prof. Urbina", schedule: "Lun, Mie, y Vie 4:35 pm a 5:20 pm", category: "Deportes", shift: "Tarde" },
  { id: 155, name: "Fútbol Grupo 2", instructor: "Prof. Urbina", schedule: "Mar y Jue 3:50 pm a 4:35 pm", category: "Deportes", shift: "Tarde" },
  { id: 156, name: "Fútbol Grupo 2", instructor: "Prof. Urbina", schedule: "Mar y Jue 4:35 pm a 5:20 pm", category: "Deportes", shift: "Tarde" },
  { id: 157, name: "Futsal", instructor: "Prof. Urbina", schedule: "Lun, Mie, y Vie 5:40 pm a 6:25 pm", category: "Deportes", shift: "Tarde" },
  { id: 158, name: "Futsal", instructor: "Prof. Urbina", schedule: "Lun, Mie, y Vie 6:25 pm a 7:10 pm", category: "Deportes", shift: "Tarde" },
  { id: 159, name: "Vóley", instructor: "Prof. Urbina", schedule: "Mar y Jue 5:40 pm a 6:25 pm", category: "Deportes", shift: "Tarde" },
  { id: 160, name: "Vóley", instructor: "Prof. Urbina", schedule: "Mar y Jue 6:25 pm a 7:10 pm", category: "Deportes", shift: "Tarde" },
  { id: 161, name: "Técnicas para sustentaciones", instructor: "Prof. Pastor", schedule: "Lun y Mie 4:15 pm a 6:00 pm", category: "Personal", shift: "Tarde" },
  { id: 162, name: "Actuación Cinematográfica", instructor: "Prof. Pastor", schedule: "Lun y Mie 6:15 pm a 8:00 pm", category: "Arte", shift: "Tarde" },
  { id: 163, name: "Dibujo Anime y Escultura", instructor: "Prof. Mendieta", schedule: "Mar y Mie 3:15 pm a 4:00 pm", category: "Arte", shift: "Tarde" },
  { id: 164, name: "Pintura y Cerámica", instructor: "Prof. Mendieta", schedule: "Mar y Mie 4:15 pm a 5:00 pm", category: "Arte", shift: "Tarde" },
  { id: 165, name: "Figura Humana y Dibujo", instructor: "Prof. Mendieta", schedule: "Mar y Mie 5:15 pm a 7:00 pm", category: "Arte", shift: "Tarde" },
  { id: 166, name: "Teatro", instructor: "Prof. Flores", schedule: "Lun 3:15 pm a 5:00 pm", category: "Arte", shift: "Tarde" },
  { id: 167, name: "Teatro", instructor: "Prof. Flores", schedule: "Lun 5:15 pm a 7:00 pm", category: "Arte", shift: "Tarde" },
  { id: 168, name: "Guitarra Rock", instructor: "Prof. Tovar", schedule: "Lun 3:15 pm a 5:00 pm", category: "Música", shift: "Tarde" },
  { id: 169, name: "Guitarra Rock", instructor: "Prof. Tovar", schedule: "Lun 5:15 pm a 7:00 pm", category: "Música", shift: "Tarde" },
  { id: 170, name: "Pintura en tela", instructor: "Prof. Llanos", schedule: "Jue 5:15 pm a 7:00 pm", category: "Arte", shift: "Tarde" },
  { id: 171, name: "Danzas afroperuanas", instructor: "Prof. Ochoa", schedule: "Jue 4:15 pm a 5:00 pm", category: "Arte", shift: "Tarde" },
  { id: 172, name: "Caporales, Morenada y Diablada", instructor: "Prof. Ochoa", schedule: "Jue 5:15 pm a 6:00 pm", category: "Arte", shift: "Tarde" }
];

const CATEGORIES = ["Todos", "Música", "Deportes", "Arte", "Personal"];

export default function App() {
  // --- STATE MANAGEMENT ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [activeShift, setActiveShift] = useState("Mañana");

  /**
   * FILTERING LOGIC
   * Usamos useMemo para evitar re-calculos innecesarios en cada render.
   * Complejidad: O(n)
   */
  const filteredWorkshops = useMemo(() => {
    return INITIAL_WORKSHOPS.filter(workshop => {
      const matchesSearch = workshop.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            workshop.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "Todos" || workshop.category === selectedCategory;
      const matchesShift = workshop.shift === activeShift;
      return matchesSearch && matchesCategory && matchesShift;
    });
  }, [searchTerm, selectedCategory, activeShift]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Header con branding y mensaje personalizado */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-12 px-4 shadow-lg mb-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-600/30 px-4 py-1 rounded-full text-sm mb-4 backdrop-blur-sm border border-white/10">
            <Heart size={14} className="fill-current text-pink-400" /> 
            <span>Hecho especialmente para ti</span>
          </div>
          <h1 className="text-4xl font-black mb-3 tracking-tight">Horario de Talleres Presenciales</h1>
          <p className="text-blue-100 text-lg opacity-90 max-w-xl mx-auto italic leading-relaxed">
            "Consulta los horarios disponibles para planificar tu semana en SENATI"
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4">
        
        {/* Navigation & Controls Section */}
        <section className="sticky top-4 z-20 bg-white/95 backdrop-blur-md p-5 rounded-[2.5rem] shadow-2xl border border-white/20 mb-10">
          <div className="flex flex-col xl:flex-row gap-6 items-center">
            {/* Search Input */}
            <div className="relative w-full xl:w-1/3 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Buscar por taller o docente..." 
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-none bg-slate-100 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all text-sm font-medium"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Shift Toggle */}
            <div className="flex bg-slate-200/50 p-1.5 rounded-2xl w-full xl:w-auto">
              {["Mañana", "Tarde"].map(s => (
                <button 
                  key={s}
                  onClick={() => setActiveShift(s)}
                  className={`flex-1 xl:flex-none px-10 py-3 rounded-xl font-black text-sm uppercase tracking-wider transition-all duration-300 ${activeShift === s ? 'bg-white shadow-lg text-blue-700' : 'text-slate-500 hover:text-slate-700 opacity-70'}`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Category Chips */}
            <div className="flex flex-wrap gap-2 justify-center xl:justify-start">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    selectedCategory === cat 
                    ? 'bg-blue-600 text-white shadow-blue-500/20 shadow-xl' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Counter Info */}
        <div className="mb-8 flex items-center justify-between px-4">
          <div className="flex items-center gap-3 text-slate-500">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                <Info size={20} className="text-blue-500" />
            </div>
            <p className="text-sm font-medium">
              Mostrando <span className="text-slate-900 font-black text-lg">{filteredWorkshops.length}</span> talleres para el turno <span className="text-blue-700 font-black uppercase tracking-tight">{activeShift}</span>
            </p>
          </div>
        </div>

        {/* Workshops Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-20">
          {filteredWorkshops.length > 0 ? (
            filteredWorkshops.map(workshop => (
              <WorkshopCard key={workshop.id} workshop={workshop} />
            ))
          ) : (
            <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
              <div className="bg-slate-50 w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100">
                <Search size={48} className="text-slate-300" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-3 tracking-tight">Sin coincidencias</h3>
              <p className="text-slate-500 max-w-xs mx-auto text-lg leading-relaxed">
                Prueba con otros términos o filtros.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer minimalista */}
      <footer className="mt-auto border-t border-slate-200 py-12 text-center text-slate-400">
        <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <p className="font-bold text-xs uppercase tracking-[0.3em] text-slate-500">SENATI</p>
        </div>
        <p className="text-[10px] font-medium opacity-60">Organización interna de talleres extracurriculares</p>
      </footer>
    </div>
  );
}

/**
 * COMPONENT: WorkshopCard
 * UI Reutilizable para mostrar la información detallada del taller.
 */
function WorkshopCard({ workshop }) {
  const getCategoryStyles = (category) => {
    switch(category) {
      case 'Música': return { icon: <Music />, color: 'bg-indigo-50 text-indigo-600 border-indigo-100 shadow-indigo-100' };
      case 'Deportes': return { icon: <Trophy />, color: 'bg-orange-50 text-orange-600 border-orange-100 shadow-orange-100' };
      case 'Arte': return { icon: <Palette />, color: 'bg-rose-50 text-rose-600 border-rose-100 shadow-rose-100' };
      case 'Personal': return { icon: <Users />, color: 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-100' };
      default: return { icon: <BookOpen />, color: 'bg-blue-50 text-blue-600 border-blue-100 shadow-blue-100' };
    }
  };

  const styles = getCategoryStyles(workshop.category);
  
  // Extraemos días y horas usando String Manipulation
  const days = workshop.schedule.split(/(?=\d)/)[0];
  const time = workshop.schedule.match(/\d.*/);

  return (
    <div className="group bg-white rounded-[2.5rem] p-8 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col relative overflow-hidden">
      {/* Elemento decorativo de fondo */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 group-hover:opacity-10 transition-opacity ${styles.color.split(' ')[0]}`} />

      {/* Category Icon & Badge */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className={`p-4 rounded-[1.25rem] border ${styles.color} group-hover:scale-110 transition-all duration-500`}>
          {React.cloneElement(styles.icon, { size: 30, strokeWidth: 2.5 })}
        </div>
        <span className={`text-[9px] font-black uppercase tracking-[0.3em] px-4 py-2 rounded-full border ${styles.color} shadow-sm`}>
          {workshop.category}
        </span>
      </div>
      
      {/* Info Content */}
      <div className="mb-8 flex-grow">
        <h3 className="text-2xl font-black text-slate-900 mb-3 leading-[1.1] tracking-tighter group-hover:text-blue-700 transition-colors">
          {workshop.name}
        </h3>
        <div className="flex items-center gap-3 text-slate-500">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[10px] font-black border border-slate-200">
            {workshop.instructor.split('Prof. ')[1] ? workshop.instructor.split('Prof. ')[1][0] : 'P'}
          </div>
          <span className="text-sm font-bold tracking-tight">{workshop.instructor}</span>
        </div>
      </div>

      {/* Schedule Detail Box */}
      <div className="space-y-4 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 group-hover:bg-white transition-all duration-500">
        <div className="flex items-start gap-4">
          <Calendar size={20} className="mt-1 text-blue-500 opacity-70" strokeWidth={2.5} />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-[0.1em] mb-0.5">Días</span>
            <span className="text-sm font-extrabold text-slate-700 leading-snug">{days}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 pt-4 border-t border-slate-200/40">
          <Clock size={20} className="text-blue-500 opacity-70" strokeWidth={2.5} />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-[0.1em] mb-0.5">Horario</span>
            <span className="text-base font-black text-blue-900 tracking-tight">{time}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
