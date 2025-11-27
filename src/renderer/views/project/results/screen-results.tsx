/* eslint-disable prettier/prettier */
/* eslint-disable react-hooks/exhaustive-deps */
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

export function ScreenResults() {
  const { projectSlug } = useParams();
  const [htmlContent, setHtmlContent] = useState<string>('');

  const getHtmlFile = async () => {
    const res = await window.electron.ipcRenderer.invoke('api-call', {
      projectName: projectSlug,
      type: 'text/html',
      location: 'httpx_screen/screenshot/screenshot.html',
    });
    setHtmlContent(res.body);
  };

  useEffect(() => {
    getHtmlFile();
  }, []);

  return (
    <div className="w-full h-full">
      {htmlContent ? (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      ) : (
        <p className="p-4 text-muted-foreground">Loading screenshots...</p>
      )}
    </div>
  );
}
