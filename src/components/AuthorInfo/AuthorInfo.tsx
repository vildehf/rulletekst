import './AuthorInfo.css'

type AuthorInfoProps = {
  name?: string | null
  email?: string | null
  profileImage?: {
    url?: string | null
    alt?: string | null
  } | null
}

export default function AuthorInfo({ name, email, profileImage }: AuthorInfoProps) {
  return (
    <div className="author-info">
      {profileImage?.url && (
        <img
          src={profileImage.url}
          alt={profileImage.alt || 'Forfatterens profilbilde'}
          className="author-avatar"
        />
      )}

      <p>Skrevet av: {name || email}</p>
    </div>
  )
}
