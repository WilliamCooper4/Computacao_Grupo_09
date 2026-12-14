import { Card, ScreenFrame, SectionHeading, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

const meals = [
  { name: 'Pequeno-almoço', icon: '☼', foods: ['Iogurte natural · 150 g · 92 kcal', 'Aveia · 40 g · 156 kcal'] },
  { name: 'Almoço', icon: '☼', foods: ['Salmão grelhado · 120 g · 250 kcal', 'Arroz integral · 100 g · 123 kcal'] },
  { name: 'Lanche', icon: '☼', foods: ['Maçã · 1 unidade · 80 kcal'] },
  { name: 'Jantar', icon: '☾', foods: ['Sopa de legumes · 250 g · 110 kcal'] },
];

export default function FoodLogScreen() {
  return (
    <ScreenFrame title="Registo de alimentos" selectedTab="log">
      <View style={styles.headingRow}>
        <SectionHeading>Registo do dia</SectionHeading>
        <View style={styles.addButton}><Text style={styles.addText}>+</Text></View>
      </View>
      <View style={styles.datePicker}>
        <View style={styles.arrow}><Text style={styles.arrowText}>‹</Text></View>
        <View style={styles.date}><Text style={styles.dateText}>Hoje · 17 dezembro</Text></View>
        <View style={styles.arrow}><Text style={styles.arrowText}>›</Text></View>
      </View>

      <View style={styles.meals}>
        {meals.map((meal) => (
          <Card key={meal.name} style={styles.mealCard}>
            <View style={styles.mealHeading}>
              <Text style={styles.mealIcon}>{meal.icon}</Text>
              <Text style={styles.mealName}>{meal.name}</Text>
              <Text style={styles.chevron}>⌃</Text>
            </View>
            {meal.foods.map((food) => (
              <View key={food} style={styles.foodRow}>
                <View style={styles.foodThumb}><Text>◦</Text></View>
                <Text style={styles.foodText}>{food}</Text>
              </View>
            ))}
          </Card>
        ))}
      </View>
      <View style={styles.total}>
        <Text style={styles.totalLabel}>Total do dia</Text>
        <Text style={styles.totalValue}>811 kcal</Text>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  addButton: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 23,
    backgroundColor: palette.teal,
  },
  addText: {
    color: palette.paper,
    fontSize: 32,
    lineHeight: 35,
  },
  datePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginVertical: 18,
  },
  arrow: {
    width: 45,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 12,
    backgroundColor: palette.gold,
  },
  arrowText: {
    color: palette.ink,
    fontSize: 28,
    lineHeight: 31,
  },
  date: {
    flex: 1,
    alignItems: 'center',
    padding: 9,
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 14,
    backgroundColor: palette.gold,
  },
  dateText: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  meals: {
    gap: 13,
  },
  mealCard: {
    padding: 15,
  },
  mealHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 13,
  },
  mealIcon: {
    color: palette.ink,
    fontSize: 25,
  },
  mealName: {
    flex: 1,
    color: palette.ink,
    fontSize: 19,
    fontWeight: '500',
  },
  chevron: {
    color: palette.ink,
    fontSize: 24,
  },
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 9,
  },
  foodThumb: {
    width: 54,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: palette.paper,
  },
  foodText: {
    flex: 1,
    color: palette.ink,
    fontSize: 13,
  },
  total: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    padding: 15,
    borderRadius: 15,
    backgroundColor: palette.teal,
  },
  totalLabel: {
    color: palette.paper,
    fontSize: 16,
    fontWeight: '600',
  },
  totalValue: {
    color: palette.paper,
    fontSize: 16,
    fontWeight: '700',
  },
});
