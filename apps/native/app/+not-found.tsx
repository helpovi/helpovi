import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Text } from "@helpovi/ui-native/components/text";
import { View } from "react-native";

import { leaveFor } from "@/lib/go";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-bg p-6">
      <Text size="large" accessibilityRole="header" className="text-center">
        {t("phone.notFound.title")}
      </Text>
      <Button onPress={() => leaveFor("/")}>{t("phone.notFound.home")}</Button>
    </View>
  );
}
