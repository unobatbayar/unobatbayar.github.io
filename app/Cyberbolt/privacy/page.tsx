import React from 'react';
import { githubIssues } from "app/config";
import { pageSocialMetadata } from "../../lib/social-metadata";

export const metadata = pageSocialMetadata({
  title: "Cyber Bolt Privacy Policy",
  description: "Privacy policy for the Cyber Bolt arcade game.",
  path: "/Cyberbolt/privacy",
  image: { url: "/Cyberbolt/og.png", alt: "Cyber Bolt" },
});

const PrivacyPolicyPage = () => {
    return (
        <div>
            <h2 className="font-semibold text-2xl mb-4">Privacy Policy</h2>
            <p className="mb-4">
                Usukhbayar Batbayar built the Cyberbolt app as an Ad Supported app. This SERVICE is provided by Usukhbayar Batbayar at no cost and is intended for use as is.
            </p>
            <p className="mb-4">
                This page is used to inform visitors regarding my policies with the collection, use, and disclosure of Personal Information if anyone decided to use my Service.
            </p>
            <p className="mb-4">
                If you choose to use my Service, then you agree to the collection and use of information in relation to this policy. The Personal Information that I collect is used for providing and improving the Service. I will not use or share your information with anyone except as described in this Privacy Policy.
            </p>
            <p className="mb-4">
                The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which are accessible at Cyberbolt unless otherwise defined in this Privacy Policy.
            </p>

            <h3 className="font-semibold text-xl mt-6 mb-4">Information Collection and Use</h3>
            <p className="mb-4">
                For a better experience, while using our Service, I may require you to provide us with certain personally identifiable information. The information that I request will be retained on your device and is not collected by me in any way.
            </p>
            <div className="mb-4">
                <p className="font-semibold">The app does use third-party services that may collect information used to identify you.</p>
                <p className="mb-4">Link to the privacy policy of third-party service providers used by the app:</p>
                <ul className="list-disc pl-6">
                    <li>
                        <a href="https://unity3d.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600">
                            Unity
                        </a>
                    </li>
                </ul>
            </div>

            <h3 className="font-semibold text-xl mt-6 mb-4">Log Data</h3>
            <p className="mb-4">
                I want to inform you that whenever you use my Service, in case of an error in the app, I collect data and information (through third-party products) on your phone called Log Data. This Log Data may include information such as your device Internet Protocol ("IP") address, device name, operating system version, the configuration of the app when utilizing my Service, the time and date of your use of the Service, and other statistics.
            </p>

            <h3 className="font-semibold text-xl mt-6 mb-4">Cookies</h3>
            <p className="mb-4">
                Cookies are files with a small amount of data that are commonly used as anonymous unique identifiers. These are sent to your browser from the websites that you visit and are stored on your device's internal memory.
            </p>
            <p className="mb-4">
                This Service does not use these "cookies" explicitly. However, the app may use third-party code and libraries that use "cookies" to collect information and improve their services. You have the option to either accept or refuse these cookies and know when a cookie is being sent to your device. If you choose to refuse our cookies, you may not be able to use some portions of this Service.
            </p>

            <h3 className="font-semibold text-xl mt-6 mb-4">Service Providers</h3>
            <p className="mb-4">
                I may employ third-party companies and individuals due to the following reasons:
            </p>
            <ul className="list-disc pl-6 mb-4">
                <li>To facilitate our Service;</li>
                <li>To provide the Service on our behalf;</li>
                <li>To perform Service-related services; or</li>
                <li>To assist us in analyzing how our Service is used.</li>
            </ul>
            <p className="mb-4">
                I want to inform users of this Service that these third parties have access to their Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.
            </p>

            <h3 className="font-semibold text-xl mt-6 mb-4">Security</h3>
            <p className="mb-4">
                I value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and I cannot guarantee its absolute security.
            </p>

            <h3 className="font-semibold text-xl mt-6 mb-4">Links to Other Sites</h3>
            <p className="mb-4">
                This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by me. Therefore, I strongly advise you to review the Privacy Policy of these websites. I have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
            </p>

            <h3 className="font-semibold text-xl mt-6 mb-4">Children's Privacy</h3>
            <div className="mb-4">
                <p className="mb-4">
                    These Services do not address anyone under the age of 13. I do not knowingly collect personally identifiable information from children under 13 years of age. In the case I discover that a child under 13 has provided me with personal information, I immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please open a <a href={githubIssues} target="_blank" rel="noopener noreferrer" className="text-blue-600">GitHub issue</a> so that I will be able to do the necessary actions.
                </p>
            </div>

            <h3 className="font-semibold text-xl mt-6 mb-4">Changes to This Privacy Policy</h3>
            <p className="mb-4">
                I may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. I will notify you of any changes by posting the new Privacy Policy on this page.
            </p>
            <p className="mb-4">This policy is effective as of 2021-02-22</p>

            <h3 className="font-semibold text-xl mt-6 mb-4">Contact Us</h3>
            <p className="mb-4">
                Need help with Cyber Bolt? Open a <a href={githubIssues} target="_blank" rel="noopener noreferrer" className="text-blue-600">GitHub issue</a>.
            </p>

            <p className="mt-8 text-sm text-center">
                This privacy policy page was created at <a href="https://privacypolicytemplate.net" target="_blank" rel="noopener noreferrer" className="text-blue-600">privacypolicytemplate.net</a> and modified/generated by <a href="https://app-privacy-policy-generator.nisrulz.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600">App Privacy Policy Generator</a>
            </p>
        </div>
    );
};

export default PrivacyPolicyPage;
