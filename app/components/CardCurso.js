import Image from 'next/image';

const CardCurso = ({ curso }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 relative">
      {/* Marco decorativo */}
      <img
        src="/marco_header_1.svg" // Puedes usar otro SVG si prefieres
        alt="Marco decorativo"
        width={100}
        height={100}
        className="absolute top-0 left-0"
      />
      <div className="flex flex-col items-center justify-center">
        <Image
          src="/imagen_perfil.jpg" // Imagen de perfil (si la tienes asignada para cada curso)
          alt="Imagen del curso"
          width={100}
          height={100}
          className="rounded-full mb-4" // Imagen redonda
        />
        <h3 className="text-lg font-semibold">{curso.name || 'Sin nombre'}</h3>
        <p>{curso.description || 'Sin descripción'}</p>
        <p className="font-bold">{curso.level || 'Sin nivel'}</p>
      </div>
    </div>
  );
};

export default CardCurso;
