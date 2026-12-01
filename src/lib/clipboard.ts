import { toast } from "sonner";

export async function copyToClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success("Скопировано", { description: value });
  } catch {
    toast.error("Не удалось скопировать");
  }
}
