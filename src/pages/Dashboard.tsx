import {
    ArrowRightLeftIcon,
    CalendarClockIcon,
    ChartNoAxesCombinedIcon,
    ChartPieIcon,
    ChartSplineIcon,
    ChevronDown,
    ChevronUp,
    ClipboardListIcon,
    Clock9Icon,
    CrownIcon,
    FacebookIcon,
    HashIcon,
    InstagramIcon,
    LanguagesIcon,
    LinkedinIcon,
    LogOut,
    Settings,
    SettingsIcon,
    SquareActivityIcon,
    TwitterIcon,
    Undo2Icon,
    User,
    User2,
    UsersIcon
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
} from '@/components/ui/sidebar'

import { earningData, StatisticsCardData, transactionData } from '@/utils/DataProvider'
import LanguageDropdown from '@/components/LanguageDropdown'
import ProfileDropdown from '@/components/ProfileDropdown'
import StatisticsCard from '@/components/StatisticsCard'
import ProductInsightsCard from '@/components/ProductInsightsCard'
import TotalEarningCard from '@/components/TotalEarningCard'
import SalesMetricsCard from '@/components/SalesMetricsCard'
import TransactionDatatable from '@/components/TransactionDatatable'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Link } from 'react-router-dom'
import { ModeToggle } from '@/components/mode-toggle'

const Dashboard = () => {

    return (
        <div className='flex min-h-dvh w-full'>
            <SidebarProvider>
                <Sidebar collapsible='icon' variant='sidebar'>
                    <Separator />
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <ChartNoAxesCombinedIcon className='text-primary' />
                                                <span className='font-semibold'>Dashboard</span>
                                            </a>
                                        </SidebarMenuButton>
                                        <SidebarMenuBadge className='bg-primary/10 rounded-full'>5</SidebarMenuBadge>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                        <SidebarGroup>
                            <SidebarGroupLabel>Pages</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild isActive>
                                            <a href='#'>
                                                <ChartSplineIcon />
                                                <span>Content Performance</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <UsersIcon />
                                                <span>Audience Insight</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <ChartPieIcon />
                                                <span>Engagement Metrics</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <HashIcon />
                                                <span>Hashtag Performance</span>
                                            </a>
                                        </SidebarMenuButton>
                                        <SidebarMenuBadge className='bg-primary/10 rounded-full'>3</SidebarMenuBadge>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <ArrowRightLeftIcon />
                                                <span>Competitor Analysis</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <Clock9Icon />
                                                <span>Campaign Tracking</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <ClipboardListIcon />
                                                <span>Sentiment Tracking</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <CrownIcon />
                                                <span>Influencer</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                        <SidebarGroup>
                            <SidebarGroupLabel>Supporting Features</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <SquareActivityIcon />
                                                <span>Real Time Monitoring</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <CalendarClockIcon />
                                                <span>Schedule Post & Calendar</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <Undo2Icon />
                                                <span>Report & Export</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <SettingsIcon />
                                                <span>Settings & Integrations</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <a href='#'>
                                                <UsersIcon />
                                                <span>User Management</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                    <Separator />
                    <SidebarRail />
                </Sidebar>
                <div className='flex flex-1 flex-col'>
                    <header className='bg-card sticky top-0 z-50 border-b'>
                        <div className='mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2 sm:px-6'>
                            <div className='flex items-center gap-4'>
                                <SidebarTrigger className='[&_svg]:!size-5' />
                                <Separator orientation='vertical' className='hidden !h-4 sm:block' />
                                <Breadcrumb className='hidden sm:block'>
                                    <BreadcrumbList>
                                        <BreadcrumbItem>
                                            <Link to='/register'>Home</Link>
                                        </BreadcrumbItem>
                                        <BreadcrumbSeparator />
                                        <BreadcrumbItem>
                                            <BreadcrumbLink href='#'>Dashboard</BreadcrumbLink>
                                        </BreadcrumbItem>
                                    </BreadcrumbList>
                                </Breadcrumb>
                            </div>
                            <div className='flex items-center gap-4'>
                                <ModeToggle />
                                <LanguageDropdown
                                    trigger={
                                        <Button variant='outline' size='icon'>
                                            <LanguagesIcon />
                                        </Button>
                                    }
                                />
                                <ProfileDropdown
                                    trigger={
                                        <Button variant='ghost' size='icon' className='size-9.5'>
                                            <Avatar className='size-9.5 rounded-md'>
                                                <AvatarImage src='https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png' />
                                                <AvatarFallback>JD</AvatarFallback>JD
                                            </Avatar>
                                        </Button>
                                    }
                                />
                            </div>
                        </div>
                    </header>
                    <main className='mx-auto size-full max-w-7xl flex-1 px-4 py-6 sm:px-6'>
                        <div className='grid grid-cols-2 gap-6 lg:grid-cols-3'>
                            {/* Statistics Cards */}
                            <div className='col-span-full grid gap-6 sm:grid-cols-3 md:max-lg:grid-cols-1'>
                                {StatisticsCardData.map((card, index) => (
                                    <StatisticsCard
                                        key={index}
                                        icon={card.icon}
                                        title={card.title}
                                        value={card.value}
                                        changePercentage={card.changePercentage}
                                    />
                                ))}
                            </div>

                            <div className='grid gap-6 max-xl:col-span-full lg:max-xl:grid-cols-2'>
                                {/* Product Insights Card */}
                                <ProductInsightsCard className='justify-between gap-3 [&>[data-slot=card-content]]:space-y-5' />

                                {/* Total Earning Card */}
                                <TotalEarningCard
                                    title='Total Earning'
                                    earning={24650}
                                    trend='up'
                                    percentage={10}
                                    comparisonText='Compare to last year ($84,325)'
                                    earningData={earningData}
                                    className='justify-between gap-5 sm:min-w-0 [&>[data-slot=card-content]]:space-y-7'
                                />
                            </div>

                            <SalesMetricsCard className='col-span-full xl:col-span-2 [&>[data-slot=card-content]]:space-y-6' />

                            <Card className='col-span-full w-full py-0'>
                                <TransactionDatatable data={transactionData} />
                            </Card>
                        </div>
                    </main>
                    <footer>
                        <div className='text-muted-foreground mx-auto flex size-full max-w-7xl items-center justify-between gap-3 px-4 py-3 max-sm:flex-col sm:gap-6 sm:px-6'>
                            <p className='text-sm text-balance max-sm:text-center'>
                                {`©${new Date().getFullYear()}`}{' '}
                                <a href='https://github.com/Akashpatel-18' className='text-primary'>
                                    Akash Patel
                                </a>
                            </p>
                            <div className='flex items-center gap-5'>
                                <a href='#'>
                                    <FacebookIcon className='size-4' />
                                </a>
                                <a href='#'>
                                    <InstagramIcon className='size-4' />
                                </a>
                                <a href='#'>
                                    <LinkedinIcon className='size-4' />
                                </a>
                                <a href='#'>
                                    <TwitterIcon className='size-4' />
                                </a>
                            </div>
                        </div>
                    </footer>
                </div>
            </SidebarProvider>
        </div >
    )
}

export default Dashboard
