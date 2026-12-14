import { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleProp, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle } from 'react-native';

export const palette = {
  ink: '#43371E',
  gold: '#F1BE55',
  teal: '#23A8A6',
  paper: '#FFFFFF',
  highlight: '#F8FF83',
  muted: '#716B60',
};

type ScreenFrameProps = {
  title: string;
  children: ReactNode;
  selectedTab?: 'home' | 'compare' | 'log' | 'progress' | 'options';
  showProfile?: boolean;
  showNav?: boolean;
};

export function ScreenFrame({
  title,
  children,
  selectedTab,
  showProfile = true,
  showNav = true,
}: ScreenFrameProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{title}</Text>
          {showProfile && (
            <View accessibilityLabel="Perfil" style={styles.headerAvatar}>
              <Text style={styles.avatarHead}>○</Text>
              <Text style={styles.avatarBody}>⌣</Text>
            </View>
          )}
        </View>
        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
        {showNav && <BottomNav selectedTab={selectedTab} />}
      </View>
    </SafeAreaView>
  );
}

function BottomNav({ selectedTab }: { selectedTab?: ScreenFrameProps['selectedTab'] }) {
  const items = [
    { key: 'progress', icon: '▦', label: 'Progresso' },
    { key: 'compare', icon: '⇄', label: 'Comparar' },
    { key: 'log', icon: '♨', label: 'Refeições' },
    { key: 'home', icon: '◉', label: 'Principal' },
    { key: 'options', icon: '⚙', label: 'Opções' },
  ];

  return (
    <View style={styles.bottomNav}>
      {items.map((item) => {
        const active = selectedTab === item.key;
        return (
          <View key={item.key} accessibilityLabel={item.label} style={styles.navItem}>
            <View style={[styles.navIcon, active && styles.activeNavIcon]}>
              <Text style={[styles.navGlyph, active && styles.activeNavGlyph]}>{item.icon}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

export function SectionHeading({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[styles.sectionHeading, style]}>{children}</Text>;
}

export function TextBlock({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[styles.textBlock, style]}>{children}</Text>;
}

export function Card({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function ProgressBar({ value }: { value: number }) {
  const progress = `${Math.max(0, Math.min(1, value)) * 100}%` as `${number}%`;
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: progress }]} />
    </View>
  );
}

export function Field({
  label,
  placeholder,
  secureTextEntry = false,
}: {
  label: string;
  placeholder: string;
  secureTextEntry?: boolean;
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        secureTextEntry={secureTextEntry}
        style={styles.field}
      />
    </View>
  );
}

export function TealButton({ children }: { children: ReactNode }) {
  return (
    <View style={styles.tealButton}>
      <Text style={styles.tealButtonText}>{children}</Text>
    </View>
  );
}

export function GoldButton({ children }: { children: ReactNode }) {
  return (
    <View style={styles.goldButton}>
      <Text style={styles.goldButtonText}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: palette.paper,
  },
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: 620,
    backgroundColor: palette.paper,
  },
  header: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    backgroundColor: palette.gold,
  },
  headerTitle: {
    flex: 1,
    color: palette.ink,
    fontSize: 30,
    fontWeight: '600',
    letterSpacing: -0.5,
    textTransform: 'capitalize',
  },
  headerAvatar: {
    width: 43,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarHead: {
    color: palette.ink,
    fontSize: 30,
    lineHeight: 32,
  },
  avatarBody: {
    marginTop: -8,
    color: palette.ink,
    fontSize: 32,
    lineHeight: 28,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 21,
    paddingBottom: 25,
    gap: 12,
  },
  sectionHeading: {
    marginBottom: 7,
    color: palette.ink,
    fontSize: 23,
    fontWeight: '500',
  },
  textBlock: {
    color: palette.ink,
  },
  card: {
    padding: 14,
    borderWidth: 3,
    borderColor: palette.ink,
    borderRadius: 21,
    backgroundColor: palette.gold,
  },
  progressTrack: {
    height: 13,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: palette.ink,
    borderRadius: 8,
    backgroundColor: palette.paper,
  },
  progressFill: {
    height: '100%',
    borderRadius: 8,
    backgroundColor: palette.teal,
  },
  fieldGroup: {
    gap: 7,
  },
  fieldLabel: {
    color: palette.ink,
    fontSize: 20,
    fontWeight: '500',
  },
  field: {
    minHeight: 55,
    paddingHorizontal: 15,
    borderWidth: 3,
    borderColor: palette.ink,
    borderRadius: 18,
    backgroundColor: palette.gold,
    color: palette.ink,
    fontSize: 16,
  },
  tealButton: {
    minHeight: 65,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '60%',
    marginTop: 5,
    borderWidth: 3,
    borderColor: '#073B3B',
    borderRadius: 20,
    backgroundColor: palette.teal,
  },
  tealButtonText: {
    color: palette.paper,
    fontSize: 23,
    fontWeight: '600',
  },
  goldButton: {
    minHeight: 66,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
    borderWidth: 3,
    borderColor: palette.ink,
    borderRadius: 17,
    backgroundColor: palette.gold,
  },
  goldButtonText: {
    color: palette.ink,
    fontSize: 28,
    fontWeight: '500',
  },
  bottomNav: {
    minHeight: 79,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 9,
    paddingTop: 6,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    backgroundColor: palette.gold,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIcon: {
    width: 49,
    height: 49,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: palette.ink,
    borderRadius: 25,
    backgroundColor: palette.teal,
  },
  activeNavIcon: {
    width: 66,
    height: 66,
    marginTop: -17,
    borderRadius: 34,
  },
  navGlyph: {
    color: palette.paper,
    fontSize: 25,
    fontWeight: '600',
  },
  activeNavGlyph: {
    fontSize: 31,
  },
});
