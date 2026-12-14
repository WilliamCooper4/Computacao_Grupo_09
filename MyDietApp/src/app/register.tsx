import { Field, ScreenFrame, TealButton, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

export default function RegisterScreen() {
  return (
    <ScreenFrame title="Registo" showProfile={false} showNav={false}>
      <View style={styles.form}>
        <View style={styles.illustration}>
          <Text style={styles.bowl}>🥗</Text>
          <Text style={styles.sparkle}>☼</Text>
        </View>
        <Field label="Nome" placeholder="O teu nome" />
        <Field label="Email" placeholder="O teu email" />
        <Field label="Palavra-passe" placeholder="Cria uma palavra-passe" secureTextEntry />
        <Text style={styles.prompt}>Já tens uma conta? <Text style={styles.linkText}>Login!</Text></Text>
        <TealButton>Confirmar</TealButton>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 15,
    paddingVertical: 8,
  },
  illustration: {
    height: 160,
    marginBottom: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 26,
    backgroundColor: palette.teal,
  },
  bowl: {
    fontSize: 86,
  },
  sparkle: {
    position: 'absolute',
    top: 4,
    right: 22,
    color: palette.paper,
    fontSize: 43,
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
