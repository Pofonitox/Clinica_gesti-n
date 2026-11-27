# Sistema de Gestión Clínica Integral

Prototipo académico UCV. HTML, CSS, JavaScript, Supabase Auth y PostgreSQL.

1. Ejecutar `configuracion_supabase.sql` en SQL Editor del proyecto ya configurado.
2. Subir index.html, clinica_web.html, database.js y README.md al repositorio original.
3. Iniciar sesión con admin o consulta y la contraseña creada en Supabase.
4. Si se desea conservar registros del navegador anterior, usar Migrar datos locales desde la cuenta admin, únicamente cuando la base esté vacía. No borra el almacenamiento original.
5. Probar registro de paciente, médico, cita, cambio de estado y eliminación con datos ficticios; verificar en Table Editor y desde otro equipo. Comprobar que consulta no pueda modificar.

La página principal conserva el diseño y los módulos existentes. La ruta antigua clinica_web.html redirige a index.html para evitar mantener dos versiones distintas. Los cambios se guardan por RPC transaccional, con control de versión para evitar sobrescrituras concurrentes. Actualizar datos o navegar a otro módulo vuelve a consultar la nube. La importación JSON puede ser rechazada por restricciones de integridad; no se aplicarán cambios parciales. No ingresar datos clínicos reales. Desactivar el registro público en Authentication si no se requiere.
