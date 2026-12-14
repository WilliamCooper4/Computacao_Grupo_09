import { Field, ScreenFrame, TealButton, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

export default function LoginScreen() {
  return (
    <ScreenFrame title="Login" showProfile={false} showNav={false}>
      <View style={styles.form}>
        <View style={styles.illustration}>
          <Text style={styles.bowl}>🥗</Text>
          <Text style={styles.sparkle}>☼</Text>
        </View>
        <Field label="Nome ou Email" placeholder="O teu nome ou email" />
        <Field label="Palavra-passe" placeholder="A tua palavra-passe" secureTextEntry />
        <Text style={styles.prompt}>Ainda não tens conta? <Text style={styles.linkText}>Registar!</Text></Text>
        <TealButton>Confirmar</TealButton>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  form: {
    flex: 1,
    justifyContent: 'center',
    gap: 21,
    paddingVertical: 16,
  },
  illustration: {
    height: 190,
    marginBottom: 3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    backgroundColor: palette.teal,
  },
  bowl: {
    fontSize: 100,
  },
  sparkle: {
    position: 'absolute',
    top: 8,
    right: 24,
    color: palette.paper,
    fontSize: 49,
  },
  prompt: {
    color: palette.ink,
    fontSize: 15,
  },
  linkText: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
