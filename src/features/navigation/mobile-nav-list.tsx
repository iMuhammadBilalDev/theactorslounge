import Link from 'next/link'
import { Button } from '@nextui-org/button'
import LogoutButton from '@/app/LogoutButton'
import { useAuth } from '@/context/AuthContext'

const MobileNavList = () => {
    const { user, authLoading } = useAuth()
    return (
        <div className="flex flex-col flex-wrap gap-y-0">
            {(Object.keys(user.authUser).length > 0) && (!authLoading) && (
                <Button
                    className="justify-start px-0"
                    color="primary"
                    radius="sm"
                    size="md"
                    href="/dashboard"
                    as="a"
                    variant="light"
                >
                    Dashboard
                </Button>
            )}
            <Button
                className="justify-start px-0"
                color="primary"
                radius="sm"
                size="md"
                href="/register-interest"
                as="a"
                variant="light"
            >
                Register Interest
            </Button>
            <Button
                className="justify-start px-0"
                color="primary"
                radius="sm"
                size="md"
                href="/meet"
                as={Link}
                variant="light"
            >
                Book A Discovery Call
            </Button>
            {!(Object.keys(user.authUser).length > 0) && (!authLoading) && (
                <Button
                    className="justify-start px-0"
                    color="primary"
                    radius="sm"
                    size="md"
                    href="/login"
                    as={Link}
                    variant="light"
                >
                    Login
                </Button>
            )}
            <div className='my-2'>
                {(Object.keys(user.authUser).length > 0) && (!authLoading) && (
                    <LogoutButton />
                )}
            </div>
            <div className="flex flex-wrap justify-between mt-2">
                <Button
                    color="primary"
                    radius="sm"
                    size="sm"
                    href="/signup"
                    as={Link}
                >
                    Apply Today
                </Button>
                <Button
                    color="primary"
                    variant="light"
                    radius="sm"
                    size="sm"
                    href="/contact"
                    as={Link}
                >
                    Get in Touch
                </Button>
            </div>
        </div>
    )
}

export default MobileNavList