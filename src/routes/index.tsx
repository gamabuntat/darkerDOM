import { useNavigate } from "@solidjs/router";

import { paths } from "@/router";

export default function Home() {
  const navigate = useNavigate();
  navigate(paths.trade("BTC"), { replace: true });
}
