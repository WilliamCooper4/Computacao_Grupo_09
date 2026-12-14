import { ScreenFrame, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

const options = [
  { name: 'Objetivos', icon: '◎' },
  { name: 'Preferências', icon: '☷' },
  { name: 'Alergias', icon: '✳' },
  { name: 'Plano', icon: '▤' },
  { name: 'Notificações', icon: '♧' },
  { name: 'Unidades', icon: '⚖' },
  { name: 'Aparência', icon: '◐' },
  { name: 'Privacidade', icon: '◇' },
];

export default function OptionsScreen() {
  return (
    <ScreenFrame title="Opções" selectedTab="options">
      <View style={styles.grid}>
        {options.map((option) => (
          <View key={option.name} style={styles.optionCard}>
            <Text style={styles.optionIcon}>{option.icon}</Text>
            <Text style={styles.optionName}>{option.name}</Text>
          </View>
        ))}
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 5,
  },
  optionCard: {
    width: '48%',
    minHeight: 142,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 12,
    borderWidth: 3,
    borderColor: palette.ink,
    borderRadius: 22,
    backgroundColor: palette.gold,
  },
  optionIcon: {
    color: palette.teal,
    fontSize: 38,
    fontWeight: '600',
  },
  optionName: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});
