import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

import { useTheme } from '@/theme';

// The building blocks of the auth screens. Colours come from the hive tokens,
// never from React Navigation's theme: that one carries six colours and none
// of the ones with a contrast floor attached -- onAccent, textMuted,
// borderStrong, danger -- so reaching for it means reaching for a raw hex and
// hoping. check-contrast.mts holds every pair used below.

export function AuthScreen({ title, children }: { title: string; children: ReactNode }) {
  const { colors } = useTheme();
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.flex, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.column}>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
            {title}
          </Text>
          {children}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

type FieldProps = TextInputProps & { label: string; error?: string | null; hint?: string | null };

export function Field({ label, error, hint, ...input }: FieldProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          // A field's outline is a control boundary, which AA holds to 3:1, so
          // it takes borderStrong rather than the hairline `border`.
          { borderColor: error ? colors.danger : colors.borderStrong, color: colors.text },
        ]}
        {...input}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={[styles.note, { color: colors.danger }]}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={[styles.note, { color: colors.textMuted }]}>{hint}</Text>
      ) : null}
    </View>
  );
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  busy?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'link';
};

export function Button({ label, onPress, busy, disabled, variant = 'primary' }: ButtonProps) {
  const { colors } = useTheme();
  const inactive = disabled || busy;
  if (variant === 'link') {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        disabled={inactive}
        style={styles.link}
      >
        <Text style={[styles.linkText, { color: colors.accentText }]}>{label}</Text>
      </Pressable>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy }}
      onPress={onPress}
      disabled={inactive}
      style={({ pressed }) => [
        styles.button,
        {
          // A press swaps the fill instead of fading it: accentPressed is
          // toned to keep its contrast with the label, which opacity would
          // quietly give away. Dimming is left to the inactive state, which
          // AA exempts.
          backgroundColor: pressed ? colors.accentPressed : colors.accent,
          opacity: inactive ? 0.5 : 1,
        },
      ]}
    >
      {busy ? (
        <ActivityIndicator color={colors.onAccent} />
      ) : (
        <Text style={[styles.buttonText, { color: colors.onAccent }]}>{label}</Text>
      )}
    </Pressable>
  );
}

/**
 * A line of feedback under a form. `tone` picks the colour, because honey --
 * what the navigation theme offered here -- reads as emphasis rather than as
 * a problem, and a confirmation in the error colour reads as a failure.
 */
export function FormMessage({
  children,
  tone = 'error',
}: {
  children: ReactNode;
  tone?: 'error' | 'success';
}) {
  const { colors } = useTheme();
  return (
    <Text
      accessibilityLiveRegion="polite"
      style={[styles.message, { color: tone === 'error' ? colors.danger : colors.success }]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  column: { alignSelf: 'center', gap: 16, maxWidth: 420, width: '100%' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  field: { gap: 6 },
  label: { fontSize: 14, fontWeight: '600' },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  note: { fontSize: 13 },
  button: { alignItems: 'center', borderRadius: 10, marginTop: 8, paddingVertical: 14 },
  buttonText: { fontSize: 16, fontWeight: '600' },
  link: { alignItems: 'center', paddingVertical: 8 },
  linkText: { fontSize: 15, fontWeight: '500' },
  message: { fontSize: 14 },
});
