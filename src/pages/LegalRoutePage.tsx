import { useNavigate } from '@/router/useNavigate';
import LegalPage from '@/components/LegalPage';
export default function LegalRoutePage({page}:{page:'terms'|'privacy'}) {
 const navigate=useNavigate();
 return <LegalPage page={page} onBack={()=>navigate('/')} />;
}
