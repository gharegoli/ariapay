import { useEffect, useState } from "react";
import OTPInput from "react-otp-input";
import styles from "./styles.module.css";
import useFetcherPanel from "hooks/useFetcher/useFetcherPanel";

function Inputs({ formData, setLoading }) {
  const { post } = useFetcherPanel(false);
  const [otp, setOtp] = useState("");

  const onSubmit = async () => {
    setLoading(true);

    await post(
      "check-code",
      {
        mobile: formData?.mobile,
        code: otp,
        orderId: formData?.submitFormData?.orderId,
      },
      (res) => {
        window.location.href = res?.data?.url;
      }
    );

    setLoading(false);
  };

  useEffect(() => {
    if (otp?.length === 5) {
      onSubmit();
    }
  }, [otp]);

  return (
    <div className={styles.divOtp} dir="ltr">
      <OTPInput
        value={otp}
        onChange={setOtp}
        numInputs={5}
        renderInput={(props) => <input {...props} />}
        shouldAutoFocus={true}
        inputType="tel"
      />
    </div>
  );
}

export default Inputs;
