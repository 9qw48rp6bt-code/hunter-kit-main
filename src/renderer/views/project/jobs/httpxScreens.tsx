/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react-hooks/rules-of-hooks */
import { Button } from '../../../components/ui/button';
import { useToast } from '../../../components/ui/use-toast';
import { ProjectDetails } from '../../../types';
import { useParams } from 'react-router-dom';

export default function HttpxScreensJob(details: ProjectDetails) {
  const { toast } = useToast();
  const { projectSlug } = useParams();

  const RunHttpxScreens = async () => {
    const res = await window.electron.ipcRenderer.invoke('httpx-screens', {
      projectName: projectSlug,
    });

    if (res.success) {
      toast({
        title: 'Screenshots captured',
        description: `Screenshots saved. Check the Results > Screenshots tab to view them.`,
      });
    } else {
      toast({
        title: 'Screenshot capture failed',
        description: res.error?.message || 'An error occurred while capturing screenshots.',
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <Button onClick={RunHttpxScreens}>Process</Button>
    </>
  );
}
