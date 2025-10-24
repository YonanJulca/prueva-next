'use client';  // Marca este archivo como un componente del lado del cliente

import { useEffect, useState } from 'react';
import CardCurso from './components/CardCurso';  // Ruta correcta

export default function Home() {
  const [cursos, setCursos] = useState([]);

  // Llamada a la API para obtener los cursos
  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await fetch("https://api.digitalcollege.edu.pe/api/versioncurso-usuarios/getByUserId", {
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImEzY2RkNmNlLTc2NzktNDZhYi05NzJkLWZlZTY5NmViZmQ1OSIsInJvbF9pZCI6MSwibm9tYnJlcyI6Ik1JR1VFTCBBTkdFTCBKQUlSIiwiYXBlbGxpZG9zIjoiQ09UQVFVSVNQRSBPVElOSUFOTyIsImNvcnJlbyI6Im1pZ3VlbEBnbWFpbC5jb20iLCJpYXQiOjE3NjEzMzc2MjEsImV4cCI6MTc2MTQyNDAyMX0.nXgjP0Qmukvn8At1TSTb4xaJRpsZ3pS_B3rRtSM-CwI`, // Asegúrate de usar el token adecuado
          },
        });

        const data = await response.json();
        
        // Verifica si los datos son un arreglo antes de guardarlos
        if (Array.isArray(data)) {
          setCursos(data); // Guarda los cursos en el estado
        } else {
          console.error("La respuesta no tiene la propiedad 'courses'");
        }
      } catch (error) {
        console.error("Error al obtener los cursos:", error);
      }
    };

    fetchCursos();
  }, []); // Solo se ejecutará una vez cuando el componente se monte

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Lista de Cursos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.isArray(cursos) && cursos.length === 0 ? (
          <p>Cargando cursos...</p>
        ) : (
          Array.isArray(cursos) && cursos.map((curso) => (
            <CardCurso key={curso.id} curso={curso} />
          ))
        )}
      </div>
    </div>
  );
}
