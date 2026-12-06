import NProgress from "nprogress";
import { useEffect } from "react";
import "nprogress/nprogress.css";
import { useNavigation } from "react-router";
import { useIsFetching } from "@tanstack/react-query";

NProgress.configure({ showSpinner: false });

function TopLoadingBar() {
  const navigation = useNavigation();
  const isFetching = useIsFetching();

  const isLoading = navigation.state !== "idle" || isFetching > 0;

  useEffect(() => {
    if (isLoading) NProgress.start();
    else NProgress.done();
  }, [isLoading]);

  return null;
}

export default TopLoadingBar;
