import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Iniciar sesión",
  signOut: "Cerrar sesión",
  welcomeBack: "Hola de nuevo",
  signInHint:
    "¿Es tu primera vez aquí? Pídele un enlace de invitación a un propietario del espacio de trabajo.",
  ownerTitle: "Configura Helpovi",
  ownerIntro:
    "Eres la primera persona aquí. Puedes administrar este espacio de trabajo e invitar a más gente.",
  dataMissing:
    "Si este Helpovi ya tenía una empresa, detente aquí: sus datos no están conectados a este servidor.",
  dataMissingCheck:
    "Entonces no crees una cuenta aquí. Vuelve a conectar en /opt/data el volumen o la carpeta que guardaba la empresa y reinicia Helpovi. Tu empresa vuelve tal como estaba. Si este es un Helpovi nuevo, continúa abajo.",
  dataLost:
    "Este servidor no conserva sus datos. Todo lo que contiene se pierde cuando el servidor se actualiza o se reemplaza. Conecta un volumen con nombre o una carpeta en /opt/data antes de crear la cuenta.",
  ownerCode: "Código de configuración",
  ownerCodeHint:
    "El código que aparece al final de la instalación o, en un contenedor, HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Escribe el código de configuración",
  invitedTitle: "Tienes una invitación",
  invitedIntro:
    "Crea una cuenta para trabajar con los Bots de este espacio de trabajo. Sus propietarios pueden leer lo que escribes con ellos.",
  createAccount: "Crear cuenta",
  toSignIn: "Ir a iniciar sesión",
  unreachable: "Ahora no hay conexión con Helpovi.",
  name: "Nombre",
  email: "Correo electrónico",
  password: "Contraseña",
  submitting: "Un momento…",
  invalidEmail: "Escribe un correo electrónico válido",
  shortName: "Usa al menos 2 caracteres",
  shortPassword: "Usa al menos 8 caracteres",
  signInWithPasskey: "Iniciar sesión con una llave de acceso",
  signInWithPassword: "Iniciar sesión con contraseña",
  orPassword: "O usa tu correo y contraseña",
  passkeyWaiting: "Esperando tu llave de acceso…",
  createAccountWithPasskey: "Crear cuenta con una llave de acceso",
  createAccountWithPassword: "Crear cuenta con contraseña",
  usePasswordInstead: "Prefiero usar una contraseña",
  usePasskeyInstead: "Prefiero usar una llave de acceso",
  code: {
    title: "Escribe tu código",
    body: "Abre tu app de autenticación y escribe los seis dígitos que muestra para este espacio de trabajo.",
    label: "Código de seis dígitos",
    backupTitle: "Escribe un código de respaldo",
    backupBody: "Usa uno de los códigos que guardaste al activar la app. Cada uno sirve una vez.",
    backupLabel: "Código de respaldo",
    useBackup: "Usar un código de respaldo",
    useApp: "Usar la app de autenticación",
    trust: "No pedir código en este dispositivo durante 30 días",
    submit: "Continuar",
    checking: "Revisando…",
  },
  passkeyNotHere:
    "Las llaves de acceso no funcionan en esta dirección, así que esta cuenta usa contraseña.",
};
