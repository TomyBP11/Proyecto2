import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Platform,
  SafeAreaView,
  StatusBar
} from 'react-native';
import axios from 'axios';

const getBaseURL = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:3001';
  } else {
    return 'http://192.168.1.145:3001';
  }
};

const API_BASE_URL = getBaseURL();

const ListaUsuariosScreen = ({ navigation }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      console.log('Cargando usuarios desde:', `${API_BASE_URL}/api/usuarios`);
      const response = await axios.get(`${API_BASE_URL}/api/usuarios`);

      if (response.data.success) {
        setUsuarios(response.data.data || []);
      } else {
        Alert.alert('Error', response.data.message || 'Error al cargar usuarios');
      }
    } catch (error) {
      console.error('Error:', error);
      if (error.response) {
        Alert.alert('Error', `Error ${error.response.status}: ${error.response.data?.message || 'Error del servidor'}`);
      } else if (error.request) {
        Alert.alert('Error', 'No se pudo conectar con el servidor. Verifica que esté ejecutándose.');
      } else {
        Alert.alert('Error', error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const getTipoUsuario = (tipo) => {
    if (tipo === 'medico') return 'Médico';
    if (tipo === 'paciente') return 'Paciente';
    return tipo || 'No especificado';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.teal} />
        <Text style={styles.loadingText}>Cargando usuarios...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.bgTop} />
      <View style={styles.bgBottom} />

      <View style={styles.wrapper}>
        <View style={styles.header}>
          <Text style={styles.brand}>SaludPlus</Text>
          <Text style={styles.subtitle}>Lista de usuarios registrados</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Usuarios ({usuarios.length})</Text>

          <ScrollView style={styles.scrollContainer}>
            {usuarios.length === 0 ? (
              <View style={styles.noDataContainer}>
                <Text style={styles.noDataText}>No hay usuarios registrados</Text>
                <Text style={styles.noDataSubtext}>
                  Los usuarios aparecerán aquí cuando se registren en el sistema
                </Text>
              </View>
            ) : (
              usuarios.map((usuario, index) => (
                <View key={usuario.id_usuario || index} style={styles.userCard}>
                  <View style={styles.userHeader}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {usuario.nombre?.[0]?.toUpperCase() || 'U'}
                        {usuario.apellido?.[0]?.toUpperCase() || ''}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.userName}>
                        {usuario.nombre} {usuario.apellido}
                      </Text>
                      <Text style={styles.userEmail}>{usuario.correo}</Text>
                    </View>
                    <View style={[
                      styles.roleBadge,
                      usuario.tipo_usuario === 'medico' ? styles.badgeMedico :
                      usuario.tipo_usuario === 'paciente' ? styles.badgePaciente : styles.badgeOtro
                    ]}>
                      <Text style={styles.roleText}>{getTipoUsuario(usuario.tipo_usuario)}</Text>
                    </View>
                  </View>
                  <Text style={styles.userId}>ID: {usuario.id_usuario}</Text>
                </View>
              ))
            )}
          </ScrollView>

          <View style={styles.actions}>
            <OutlineButton text="Actualizar lista" onPress={cargarUsuarios} />
            <PrimaryButton text="Volver al perfil" onPress={() => navigation.goBack()} />
          </View>
        </View>

        <Text style={styles.footer}>© 2025 SaludPlus • Datos protegidos</Text>
      </View>
    </SafeAreaView>
  );
};

/* ---------- Subcomponentes ---------- */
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
  wrapper: { flex: 1, paddingHorizontal: 24, paddingVertical: 30 },
  header: { alignItems: 'center', marginBottom: 12 },
  brand: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.muted },
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 6
  },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginBottom: 10, textAlign: 'center' },
  scrollContainer: { flex: 1, marginBottom: 16 },
  userCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E6ECF2'
  },
  userHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E8FFFA',
    borderWidth: 1,
    borderColor: '#C8F3EA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  avatarText: { fontSize: 18, fontWeight: '800', color: COLORS.teal },
  userName: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  userEmail: { fontSize: 13, color: COLORS.muted },
  userId: { fontSize: 12, color: COLORS.muted, textAlign: 'right', marginTop: -4 },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start'
  },
  badgeMedico: { backgroundColor: '#E6FFFA' },
  badgePaciente: { backgroundColor: '#EEF7FF' },
  badgeOtro: { backgroundColor: '#F0F0F0' },
  roleText: { fontSize: 12, fontWeight: '700', color: COLORS.teal },
  noDataContainer: { alignItems: 'center', padding: 40 },
  noDataText: { fontSize: 16, color: COLORS.muted, marginBottom: 6 },
  noDataSubtext: { fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 6 },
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
  footer: { textAlign: 'center', marginTop: 18, color: COLORS.muted, fontSize: 12 },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.bg
  },
  loadingText: { color: COLORS.text, fontSize: 16, marginTop: 10 }
});

export default ListaUsuariosScreen;
