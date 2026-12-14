import { Card, ScreenFrame, SectionHeading, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

const nutrients = [
  ['Peso', '125 g', '25 g'],
  ['Energia', '61 kcal', '98 kcal'],
  ['Lípidos', '3,3 g', '2,5 g'],
  ['Hidratos de carbono', '4,7 g', '16 g'],
  ['Fibra', '0 g', '3,2 g'],
  ['Proteína', '3,5 g', '2,1 g'],
  ['Sal', '0,1 g', '0,08 g'],
];

export default function CompareScreen() {
  return (
    <ScreenFrame title="Comparar alimentos" selectedTab="compare">
      <SectionHeading>Escolhe dois alimentos</SectionHeading>
      <View style={styles.products}>
        {[
          { name: 'Iogurte natural', icon: '🥛' },
          { name: 'Barra de cereais', icon: '🍫' },
        ].map((item) => (
          <View key={item.name} style={styles.productColumn}>
            <View style={styles.productName}><Text style={styles.productNameText}>{item.name}</Text></View>
            <Card style={styles.productImage}>
              <Text style={styles.productIcon}>{item.icon}</Text>
              <View style={styles.plus}><Text style={styles.plusText}>+</Text></View>
            </Card>
          </View>
        ))}
      </View>

      <View style={styles.nutrition}>
        {nutrients.map(([label, left, right]) => (
          <View key={label} style={styles.nutrientRow}>
            <View style={styles.nutrientValue}><Text style={styles.valueText}>{left}</Text></View>
            <Text style={styles.nutrientLabel}>{label}</Text>
            <View style={styles.nutrientValue}><Text style={styles.valueText}>{right}</Text></View>
          </View>
        ))}
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  products: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 22,
  },
  productColumn: {
    flex: 1,
    gap: 9,
  },
  productName: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
    borderWidth: 3,
    borderColor: palette.ink,
    borderRadius: 18,
    backgroundColor: palette.gold,
  },
  productNameText: {
    color: palette.ink,
    fontSize: 15,
    textAlign: 'center',
    fontWeight: '500',
  },
  productImage: {
    minHeight: 146,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  productIcon: {
    fontSize: 70,
  },
  plus: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 19,
    backgroundColor: palette.paper,
  },
  plusText: {
    color: palette.ink,
    fontSize: 28,
    lineHeight: 32,
  },
  nutrition: {
    gap: 9,
  },
  nutrientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  nutrientValue: {
    flex: 1,
    minHeight: 39,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 14,
    backgroundColor: palette.gold,
  },
  valueText: {
    color: palette.ink,
    fontSize: 13,
    textAlign: 'center',
  },
  nutrientLabel: {
    flex: 1.1,
    color: palette.ink,
    fontSize: 12,
    textAlign: 'center',
  },
});
