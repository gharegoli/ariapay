
import { useEffect, useState } from "react";

export default function useIsFromGoogle() {
    const [isFromGoogle, setIsFromGoogle] = useState(false);

    useEffect(() => {
        const ref = document.referrer;

        if (ref && /https?:\/\/(www\.)?google\./i.test(ref)) {
            setIsFromGoogle(true);
        }
    }, []);

    return isFromGoogle;
}
