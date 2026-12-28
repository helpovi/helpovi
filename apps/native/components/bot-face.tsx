import type { BotAvatar } from "@helpovi/api/schemas/bots";
import { defaultAvatar, wornLook } from "@helpovi/avatar";
import { botHue } from "@helpovi/tokens";
import {
  BotFace as Face,
  type BotFaceProps as FaceProps,
} from "@helpovi/ui-native/components/bot-face";
import { createContext, useContext } from "react";

import { useSession } from "@/lib/session";

/** A Bot's face as the roster knows it: its drawn look, its colour and the picture it may wear. */
export interface FaceLook {
  avatar: BotAvatar;
  image: string | null;
  hue: number;
}

/** Each Bot's face as the roster knows it. */
export const BotLooks = createContext<ReadonlyMap<string, FaceLook>>(new Map());

export type BotFaceProps = Omit<FaceProps, "look" | "image"> & {
  /** Overrides the look the roster knows, such as in the editor; the drawing is then worn. */
  look?: BotAvatar;
  /** Overrides the picture: a server path, a file on the phone, or null for the drawing. */
  image?: string | null;
};

/** A Bot's face in its own look, or the picture it wears, wherever it is named. */
export function BotFace({ botId, look, image, hue, ...props }: BotFaceProps) {
  const known = useContext(BotLooks).get(botId);
  const { url, headers } = useSession();
  const picture = image === undefined ? (look ? null : (known?.image ?? null)) : image;
  const own = botHue(botId, hue ?? known?.hue);
  return (
    <Face
      botId={botId}
      hue={own}
      look={wornLook(look ?? known?.avatar ?? defaultAvatar(botId), own)}
      image={
        picture === null
          ? null
          : picture.startsWith("/")
            ? { uri: url(picture), headers: headers() }
            : { uri: picture }
      }
      {...props}
    />
  );
}
