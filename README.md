Gestor de Tareas  MVC
---

Enlaces del Proyecto

Video: (https://youtu.be/lSvZQ2Kvrn8)
Deployment:(https://proyecto-ing-web-login-b96wwvdlr-rjmanosalvas1s-projects.vercel.app)

---

Arquitectura del Sistema (MVC)

El proyecto se diseñó bajo la premisa de separación de responsabilidades para facilitar el mantenimiento y la escalabilidad:

1. Modelo (Model)
Ubicado en `lib/supabase.ts`. Gestiona la conexión y la integridad de los datos alojados en una base de datos PostgreSQL en **Supabase**. Define la estructura de la tabla `tareas` (id, titulo, completo, created_at).

2. Vista (View)
Implementada en `app/page.tsx` y estilizada con **Tailwind CSS**. Es una interfaz reactiva que presenta los datos al usuario y captura sus interacciones. Utiliza componentes de servidor para un renderizado optimizado (SSR).

3. Controlador (Controller)
Gestionado a través de **Server Actions** en `app/actions.ts`. Actúa como puente, recibiendo las entradas de la vista, aplicando la lógica de negocio y comunicando los cambios al modelo.



---

Tecnologías Utilizadas

* Framework: [Next.js 15+](https://nextjs.org/) (App Router)
* Estilos: [Tailwind CSS v4](https://tailwindcss.com/)
* Base de Datos: [Supabase](https://supabase.com/) (PostgreSQL)
* Lenguaje: [TypeScript](https://www.typescriptlang.org/)
* Despliegue: [Vercel](https://vercel.com/)

---

Instalación y Uso Local

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/TU_USUARIO/TU_REPOSITORIO.git](https://github.com/TU_USUARIO/TU_REPOSITORIO.git)
   cd TU_REPOSITORIO
Instalar dependencias:

Bash
npm install
Configurar variables de entorno:
Crea un archivo .env.local con tus credenciales de Supabase:

Fragmento de código
NEXT_PUBLIC_SUPABASE_URL=tu_url_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key_aqui
Ejecutar en desarrollo:

Bash
npm run dev

Roberto Manosalvas 
