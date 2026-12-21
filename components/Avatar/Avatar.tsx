import styles from "./Avatar.module.css"

type AvatarProps = {
  name: string
}

function getInitials(name: string) {
  const trimmed = name.trim()
  const capitals = trimmed.match(/\p{Lu}/gu) ?? []
  const isPascalCase =
    /^\p{Lu}[\p{L}\p{N}]*$/u.test(trimmed) && /\p{Ll}/u.test(trimmed)

  if (isPascalCase && capitals.length >= 2) {
    return capitals.slice(0, 2).join("")
  }

  return (Array.from(trimmed)[0] ?? "").toUpperCase()
}

export default function Avatar({ name }: AvatarProps) {
  return (
    <div className={styles.avatar} role="img" aria-label={name}>
      {getInitials(name)}
    </div>
  )
}
