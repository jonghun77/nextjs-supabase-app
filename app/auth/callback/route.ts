import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { type NextRequest } from "next/server";

// 구글 OAuth 완료 후 Supabase가 이 URL로 리다이렉트합니다.
// URL에 포함된 code를 실제 세션(쿠키)으로 교환하는 역할을 합니다.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);

  // Supabase가 전달해 주는 일회용 인가 코드
  const code = searchParams.get("code");

  // 로그인 성공 후 이동할 페이지 (기본값: /protected)
  const next = searchParams.get("next") ?? "/protected";

  if (code) {
    const supabase = await createClient();

    // 인가 코드 → 세션 쿠키 교환
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // 코드가 없거나 교환 실패 시 에러 페이지로 이동
  return NextResponse.redirect(
    `${origin}/auth/error?error=구글 로그인 중 오류가 발생했습니다`,
  );
}
