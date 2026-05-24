import { getProfile, updateProfile } from "./actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default async function ProfilePage() {
  const profile = await getProfile();

  return (
    <div className="flex w-full max-w-xl flex-1 flex-col gap-8">
      <div>
        <h2 className="mb-1 text-2xl font-bold">내 프로필</h2>
        <p className="text-sm text-muted-foreground">
          프로필 정보를 수정하고 저장하세요.
        </p>
      </div>

      <form action={updateProfile} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="username">사용자 이름</Label>
          <Input
            id="username"
            name="username"
            placeholder="홍길동123"
            defaultValue={profile?.username ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="full_name">이름</Label>
          <Input
            id="full_name"
            name="full_name"
            placeholder="홍길동"
            defaultValue={profile?.full_name ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="avatar_url">프로필 사진 URL</Label>
          <Input
            id="avatar_url"
            name="avatar_url"
            placeholder="https://example.com/avatar.png"
            defaultValue={profile?.avatar_url ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="website">웹사이트</Label>
          <Input
            id="website"
            name="website"
            placeholder="https://my-site.com"
            defaultValue={profile?.website ?? ""}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bio">소개</Label>
          <textarea
            id="bio"
            name="bio"
            placeholder="간단한 자기소개를 입력하세요."
            defaultValue={profile?.bio ?? ""}
            rows={4}
            className="flex w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <Button type="submit" className="self-start">
          저장
        </Button>
      </form>
    </div>
  );
}
