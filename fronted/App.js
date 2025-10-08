import React, { useState } from 'react';
import { 
  Text, 
  TextInput, 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  Alert, 
  Platform, 
  SafeAreaView,
  StatusBar,
  ScrollView
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import axios from 'axios';
import User from './User';
import ListaUsuariosScreen from './ListaUsuariosScreen';

const Stack = createStackNavigator();

const getBaseURL = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:3001';
  } else {
    return 'http://192.168.1.145:3001';
  }
};

const API_BASE_URL = getBaseURL();

function LoginScreen({ navigation }) {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('paciente');

  const handleLogin = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        correo,
        contrasena,
      });

      if (response.data.success) {
        navigation.replace('User', { user: response.data.user });
      } else {
        Alert.alert('Error', response.data.message);
      }
    } catch (error) {
      Alert.alert('Error', `No se pudo conectar con el servidor. URL: ${API_BASE_URL}`);
      console.error(error);
    }
  };

  const handleRegistro = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/registro`, {
        nombre,
        apellido,
        correo,
        contrasena,
        tipo_usuario: tipoUsuario
      });

      if (response.data.success) {
        Alert.alert('Éxito', `Registro Exitoso: Bienvenido, ${nombre}`);
        setEsRegistro(false);
        setNombre('');
        setApellido('');
        setCorreo('');
        setContrasena('');
      } else {
        Alert.alert('Error', response.data.message);
      }
    } catch (error) {
      Alert.alert('Error', `No se pudo conectar con el servidor. URL: ${API_BASE_URL}`);
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.bgTop} />
      <View style={styles.bgBottom} />

      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View style={styles.wrapper}>
          <View style={styles.header}>
            <Text style={styles.brand}>SaludPlus</Text>
            <Text style={styles.subtitle}>
              {esRegistro ? 'Crea tu cuenta' : 'Bienvenido de nuevo'}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>
              {esRegistro ? 'Registro de usuario' : 'Iniciar sesión'}
            </Text>

            {esRegistro && (
              <>
                <Text style={styles.label}>Nombre</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Nombre"
                  value={nombre}
                  onChangeText={setNombre}
                />
                <Text style={styles.label}>Apellido</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Apellido"
                  value={apellido}
                  onChangeText={setApellido}
                />
              </>
            )}

            <Text style={styles.label}>Correo electrónico</Text>
            <TextInput
              style={styles.input}
              placeholder="Correo"
              value={correo}
              onChangeText={setCorreo}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Contraseña</Text>
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              value={contrasena}
              onChangeText={setContrasena}
              secureTextEntry
            />

            {esRegistro && (
              <>
                <Text style={styles.label}>Tipo de usuario</Text>
                <View style={styles.radioContainer}>
                  <TouchableOpacity 
                    style={styles.radioButton}
                    onPress={() => setTipoUsuario('paciente')}
                  >
                    <View style={styles.radioCircle}>
                      {tipoUsuario === 'paciente' && <View style={styles.selectedRb} />}
                    </View>
                    <Text style={styles.radioText}>Paciente</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.radioButton}
                    onPress={() => setTipoUsuario('medico')}
                  >
                    <View style={styles.radioCircle}>
                      {tipoUsuario === 'medico' && <View style={styles.selectedRb} />}
                    </View>
                    <Text style={styles.radioText}>Médico</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            <View style={styles.actions}>
              <PrimaryButton 
                text={esRegistro ? 'Registrarse' : 'Iniciar sesión'} 
                onPress={esRegistro ? handleRegistro : handleLogin} 
              />
            </View>

            <TouchableOpacity 
              style={styles.switchButton}
              onPress={() => setEsRegistro(!esRegistro)}
            >
              <Text style={styles.switchText}>
                {esRegistro 
                  ? "¿Ya tienes cuenta? Inicia sesión" 
                  : "¿No tienes cuenta? Regístrate"}
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.footer}>© 2025 SaludPlus • Datos protegidos</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Botón Primario ---------- */
function PrimaryButton({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.primaryBtn} onPress={onPress} activeOpacity={0.88}>
      <Text style={styles.primaryBtnText}>{text}</Text>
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
  wrapper: { flex: 1, paddingHorizontal: 24, paddingVertical: 40, width: '100%', maxWidth: 480 },
  header: { alignItems: 'center', marginBottom: 18 },
  brand: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  subtitle: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  card: {
    width: '100%',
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
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 20
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    fontSize: 15,
    marginBottom: 12
  },
  radioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    marginTop: 6
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8
  },
  selectedRb: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.teal
  },
  radioText: { fontSize: 15, color: COLORS.text },
  actions: { marginTop: 14 },
  primaryBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  primaryBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '800' },
  switchButton: { marginTop: 14 },
  switchText: { color: COLORS.teal, fontSize: 15, textAlign: 'center', fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 20, color: COLORS.muted, fontSize: 12 }
});

function MainApp() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="User" 
          component={User}
          options={{ title: 'Mi Perfil', headerBackTitle: 'Cerrar sesión' }}
        />
        <Stack.Screen 
          name="ListaUsuarios" 
          component={ListaUsuariosScreen}
          options={{ title: 'Lista de Usuarios', headerBackTitle: 'Volver' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default MainApp;
