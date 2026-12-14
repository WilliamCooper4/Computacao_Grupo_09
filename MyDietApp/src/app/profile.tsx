import { Card, ScreenFrame, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

const details = [
  { label: 'Email', value: 'utilizador@email.com' },
  { label: 'Data de nascimento', value: 'Adicionar data' },
  { label: 'Outras informações', value: 'Altura, peso e objetivos' },
];

export default function ProfileScreen() {
  return (
    <ScreenFrame title="Perfil">
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarHead}>○</Text>
          <Text style={styles.avatarBody}>◡</Text>
        </View>
        <Text style={styles.username}>Utilizador</Text>
      </View>

      <Text style={styles.sectionTitle}>Dados pessoais</Text>
      <View style={styles.details}>
        {details.map((item) => (
          <Card key={item.label} style={styles.detailCard}>
            <Text style={styles.detailLabel}>{item.label}</Text>
            <Text style={styles.detailValue}>{item.value}</Text>
          </Card>
        ))}
      </View>
      <View style={styles.editButton}><Text style={styles.editText}>Editar perfil</Text></View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  profile: {
    alignItems: 'center',
    paddingVertical: 27,
  },
  avatar: {
    width: 128,
    height: 128,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: palette.ink,
    borderRadius: 64,
    backgroundColor: palette.teal,
  },
  avatarHead: {
    color: palette.paper,
    fontSize: 70,
    lineHeight: 72,
  },
  avatarBody: {
    position: 'absolute',
    bottom: -7,
    color: palette.paper,
    fontSize: 80,
    lineHeight: 90,
  },
  username: {
    marginTop: 15,
    color: palette.ink,
    fontSize: 32,
    fontWeight: '500',
  },
  sectionTitle: {
    marginBottom: 13,
    color: palette.ink,
    fontSize: 24,
    fontWeight: '500',
  },
  details: {
    gap: 12,
  },
  detailCard: {
    gap: 5,
    padding: 17,
  },
  detailLabel: {
    color: palette.ink,
    fontSize: 17,
    fontWeight: '600',
  },
  detailValue: {
    color: palette.muted,
    fontSize: 14,
  },
  editButton: {
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
    paddingHorizontal: 30,
    paddingVertical: 13,
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 15,
    backgroundColor: palette.teal,
  },
  editText: {
    color: palette.paper,
    fontSize: 16,
    fontWeight: '600',
  },
});
