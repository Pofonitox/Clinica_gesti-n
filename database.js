const SUPABASE_URL =
  "https://esyhmfqynxruoblxwjol.supabase.co";

const SUPABASE_KEY =
  "sb_publishable__8dyzPQnJ4T6o0JG6l8OMQ_qWAXp_q_";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.clinicaCloud={
 async hasSession(){const {data,error}=await db.auth.getSession();if(error)throw error;return !!data.session},
 async signIn(user,password){const email=user.includes('@')?user:user+'@clinica.com';const {error}=await db.auth.signInWithPassword({email,password});if(error)throw error},
 async signOut(){const {error}=await db.auth.signOut();if(error)throw error},
 async profile(){const {data,error}=await db.from('usuarios').select('usuario,rol').single();if(error||!data)throw new Error('Cuenta sin perfil autorizado');return data},
 async read(){const {data,error}=await db.rpc('clinica_leer');if(error)throw error;return data},
 async write(snapshot,version){const {data,error}=await db.rpc('clinica_guardar',{p_datos:snapshot,p_version:version});if(error)throw error;return data}
};
