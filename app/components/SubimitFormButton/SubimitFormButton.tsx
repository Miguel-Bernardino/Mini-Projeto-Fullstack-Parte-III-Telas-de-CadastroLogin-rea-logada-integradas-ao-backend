import React from "react";
import { useMediaQuery } from "react-responsive";
import styles from '../../styles/SubimitFormButton/SubimitFormButton.module.css'

type SubimitDateButtonProps = {
    children?: React.ReactNode; 
} & React.ComponentProps<'input'>;

const SubimitDateButtonDesktop: React.FC<SubimitDateButtonProps> = ({children, ...props }) => {
  
  const isMobile = useMediaQuery({ maxWidth: 767 }); 
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 }); 
  
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  //<hr className={styles["divisor-line"]}/> 
  return (
    
    <div className={""}> 
        

        
        <label htmlFor="button" className={styles["label-button"]}>
            {children}
        </label>

        <input {...props} id="button" type="submit" className="absolute -left-[9999px]"/>

    </div>
  )
}

export default SubimitDateButtonDesktop;
