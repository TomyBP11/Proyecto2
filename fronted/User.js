import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert, 
  Platform, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';

export default function User({ route, navigation }) {
  const { user } = route.params;

  console.log('Datos del usuario en User:', user);

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const confirmar = window.confirm("¿Estás seguro de que quieres cerrar sesión?");
      if (confirmar) {
        window.location.href = window.location.origin;
      }
    } else {
      Alert.alert(
        "Cerrar sesión",
        "¿Estás seguro de que quieres cerrar sesión?",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Sí, cerrar sesión", onPress: () => navigation.replace('Login') }
        ]
      );
    }
  };

  const getTipoUsuario = () => {
    console.log('Tipo de usuario recibido:', user.tipo_usuario);
    if (user.tipo_usuario === 'medico') return 'Médico';
    if (user.tipo_usuario === 'paciente') return 'Paciente';
    if (user.tipo_usuario) return user.tipo_usuario;
    return 'No especificado';
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {/* Fondos decorativos */}
      <View style={styles.bgTop} />
      <View style={styles.bgBottom} />

      <View style={styles.wrapper}>
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.brand}>SaludPlus</Text>
          <Text style={styles.subtitle}>Panel de {getTipoUsuario()}</Text>
        </View>

        {/* Tarjeta principal */}
        <View style={styles.card}>
          <Text style={styles.welcome}>¡Bienvenido!</Text>
          <Text style={styles.userName}>{user.nombre} {user.apellido}</Text>
          <Text style={styles.userEmail}>{user.correo}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Información del usuario</Text>
            <InfoItem label="Rol" value={getTipoUsuario()} />
            <InfoItem label="Nombre" value={user.nombre} />
            <InfoItem label="Apellido" value={user.apellido} />
            <InfoItem label="Correo" value={user.correo} />
            <InfoItem label="ID" value={user.id_usuario} />
          </View>

          <View style={styles.actions}>
            <OutlineButton
              text="Ver lista de usuarios"
              onPress={() => navigation.navigate('ListaUsuarios')}
            />
            <PrimaryButton
              text="Cerrar sesión"
              onPress={handleLogout}
            />
          </View>
        </View>

        <Text style={styles.footer}>© 2025 SaludPlus • Datos protegidos</Text>
      </View>
    </SafeAreaView>
  );
}

/* ---------- Subcomponentes ---------- */
function InfoItem({ label, value }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value ?? '—'}</Text>
    </View>
  );
}

function PrimaryButton({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.primaryBtn} onPress={onPress} activeOpacity={0.88}>
      <Text style={styles.primaryBtnText}>{text}</Text>
    </TouchableOpacity>
  );
}

function OutlineButton({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.outlineBtn} onPress={onPress} activeOpacity={0.88}>
      <Text style={styles.outlineBtnText}>{text}</Text>
    </TouchableOpacity>
  );
}

/* ---------- Estilos visuales SaludPlus ---------- */
const COLORS = {
  bg: '#F6FAFC',
  mint: '#22C3A6',
  teal: '#0EA5A8',
  dark: '#0F172A',
  text: '#1F2A44',
  muted: '#6B7A90',
  white: '#FFFFFF',
  card: 'rgba(255,255,255,0.9)',
  glassBorder: 'rgba(255,255,255,0.6)'
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  bgTop: {
    position: 'absolute',
    top: -140,
    right: -120,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: COLORS.mint,
    opacity: 0.18
  },
  bgBottom: {
    position: 'absolute',
    bottom: -160,
    left: -140,
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: COLORS.teal,
    opacity: 0.15
  },
  wrapper: { flex: 1, paddingHorizontal: 24, paddingVertical: 40, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 14 },
  brand: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  card: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 24,
    elevation: 6
  },
  welcome: { fontSize: 20, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  userName: { fontSize: 18, fontWeight: '700', color: COLORS.teal, textAlign: 'center', marginTop: 6 },
  userEmail: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 20 },
  infoBox: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E6ECF2',
    marginBottom: 18
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 10,
    textAlign: 'center'
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6
  },
  infoLabel: { color: COLORS.muted, fontSize: 13 },
  infoValue: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 10 },
  outlineBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white
  },
  outlineBtnText: { color: COLORS.teal, fontSize: 15, fontWeight: '800' },
  primaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center'
  },
  primaryBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
  footer: { textAlign: 'center', marginTop: 18, color: COLORS.muted, fontSize: 12 }
});
