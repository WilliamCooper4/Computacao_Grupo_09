import { GoldButton, ScreenFrame, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

export default function EntryScreen() {
  return (
    <ScreenFrame title="Entrada" showProfile={false} showNav={false}>
      <View style={styles.content}>
        <View style={styles.illustration}>
          <Text style={styles.sun}>☼</Text>
          <View style={styles.bowl}>
            <Text style={styles.food}>🥗</Text>
          </View>
        </View>
        <Text style={styles.tagline}>Pequenas escolhas,{'\n'}grandes mudanças.</Text>
        <GoldButton>Iniciar</GoldButton>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 28,
    paddingVertical: 24,
  },
  illustration: {
    height: 285,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sun: {
    position: 'absolute',
    top: 4,
    right: '22%',
    color: palette.teal,
    fontSize: 75,
  },
  bowl: {
    width: 245,
    height: 185,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    borderWidth: 5,
    borderColor: palette.ink,
    borderTopWidth: 0,
    borderBottomLeftRadius: 120,
    borderBottomRightRadius: 120,
    backgroundColor: palette.teal,
  },
  food: {
    fontSize: 82,
  },
  tagline: {
    color: palette.ink,
    fontSize: 25,
    lineHeight: 34,
    textAlign: 'center',
    fontWeight: '500',
  },
});
