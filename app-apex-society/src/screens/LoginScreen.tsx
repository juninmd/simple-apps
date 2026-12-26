import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import { theme } from '../theme';

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const { login } = useAuth();
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    // Erro inline: Alert.alert e no-op no react-native-web, entao no site o login falhava em silencio.
    const handleLogin = async () => {
        if (submitting) return;
        if (!username.trim()) {
            setError('Por favor, insira o nome de usuário.');
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            await login(username.trim());
            // After successful login, navigation should be handled by AppNavigator observing AuthContext
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : String(err));
        } finally {
            setSubmitting(false);
        }
    };

    const onChangeUsername = (text: string) => {
        setUsername(text);
        setError(null);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>APEX SOCIETY</Text>
            <Text style={styles.subtitle}>LOGIN</Text>

            <View style={styles.formContainer}>
                <FormInput
                    label="USUÁRIO"
                    placeholder="Ex: DriftKingBR"
                    value={username}
                    onChangeText={onChangeUsername}
                    autoCapitalize="none"
                />
                <FormInput
                    label="SENHA"
                    placeholder="Sua senha secreta"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                {error && (
                    <Text
                        accessibilityRole="alert"
                        accessibilityLiveRegion="polite"
                        style={styles.errorText}
                    >
                        {error}
                    </Text>
                )}

                <CustomButton
                    title={submitting ? 'ENTRANDO...' : 'ENTRAR'}
                    onPress={handleLogin}
                    style={styles.loginButton}
                />

                <TouchableOpacity
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('Signup')}
                    style={styles.signupLink}
                >
                    <Text style={styles.signupText}>NÃO TEM CONTA? CRIE UMA</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontFamily: theme.fonts.primary.bold,
        fontSize: 42,
        color: theme.colors.primary,
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontFamily: theme.fonts.secondary.bold,
        fontSize: 18,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginBottom: 40,
        letterSpacing: 2,
    },
    formContainer: {
        width: '100%',
    },
    loginButton: {
        marginTop: 20,
    },
    errorText: {
        fontFamily: theme.fonts.secondary.bold,
        color: theme.colors.errorText,
        fontSize: 14,
        textAlign: 'center',
    },
    signupLink: {
        marginTop: 30,
        alignItems: 'center',
    },
    signupText: {
        fontFamily: theme.fonts.secondary.bold,
        color: theme.colors.primary,
        fontSize: 14,
    },
});
