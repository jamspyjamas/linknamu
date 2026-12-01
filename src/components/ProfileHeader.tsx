type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white/60 shadow-[0_14px_32px_-10px_rgba(130,72,40,0.45),0_2px_6px_rgba(130,72,40,0.08)] ring-4 ring-white/80">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden className="text-4xl font-semibold text-muted">
            {name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-6 text-[22px] font-bold tracking-[-0.02em]">{name}</h1>
      <p className="mt-2 max-w-[300px] text-[15px] leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
