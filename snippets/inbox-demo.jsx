// Animated preview of the Inbox for the "Your inbox" page. Not interactive.
// Icons are Sparkle's (sparkle/src/icons/src/v2-stroke), and Lucide's Settings2 for the sliders. Styles live in /inbox-demo.css.
// Mintlify snippets: arrow functions only, named exports, hooks are global.

const ICONS = {
  "archive": <><path d="M18.9649 9.03514H5.03517V16.2002C5.03517 17.0571 5.03567 17.6377 5.07228 18.0859C5.10793 18.5222 5.17228 18.7419 5.24904 18.8926C5.43739 19.262 5.73796 19.5626 6.10744 19.751C6.25808 19.8277 6.47783 19.8921 6.91408 19.9277C7.36235 19.9643 7.94289 19.9648 8.79982 19.9648H15.2002C16.0571 19.9648 16.6377 19.9643 17.086 19.9277C17.5222 19.8921 17.742 19.8277 17.8926 19.751C18.2621 19.5626 18.5626 19.262 18.751 18.8926C18.8278 18.7419 18.8921 18.5222 18.9278 18.0859C18.9644 17.6377 18.9649 17.0571 18.9649 16.2002V9.03514ZM14 11.9648C14.5716 11.9648 15.0352 12.4284 15.0352 13C15.0352 13.5716 14.5716 14.0351 14 14.0351H10C9.4284 14.0351 8.96486 13.5716 8.96486 13C8.96486 12.4284 9.4284 11.9648 10 11.9648H14ZM20.9649 5.49999C20.9649 4.98572 20.9598 4.87953 20.9463 4.81151C20.8701 4.4289 20.5711 4.1299 20.1885 4.0537C20.1205 4.04017 20.0143 4.03514 19.5 4.03514H4.50002C3.98575 4.03514 3.87956 4.04017 3.81154 4.0537C3.42893 4.1299 3.12993 4.4289 3.05373 4.81151C3.0402 4.87953 3.03517 4.98572 3.03517 5.49999C3.03517 6.01425 3.0402 6.12045 3.05373 6.18846C3.12993 6.57108 3.42893 6.87007 3.81154 6.94628C3.83295 6.95053 3.88381 6.95821 4.02638 6.9619C4.03971 6.96224 4.05323 6.96399 4.06642 6.96483H19.9336C19.9468 6.96399 19.9603 6.96224 19.9736 6.9619C20.1162 6.95821 20.1671 6.95053 20.1885 6.94628C20.5711 6.87007 20.8701 6.57108 20.9463 6.18846C20.9598 6.12045 20.9649 6.01425 20.9649 5.49999ZM23.0352 5.49999C23.0352 5.91492 23.0399 6.27347 22.9766 6.59178C22.7674 7.64338 22.0225 8.4934 21.0352 8.85155V16.2002C21.0352 17.0231 21.0354 17.7027 20.9903 18.2549C20.9441 18.819 20.8449 19.341 20.5947 19.832C20.2079 20.591 19.591 21.2079 18.832 21.5947C18.341 21.8449 17.8191 21.9441 17.2549 21.9902C16.7028 22.0353 16.0231 22.0351 15.2002 22.0351H8.79982C7.97691 22.0351 7.29727 22.0353 6.74513 21.9902C6.18097 21.9441 5.65901 21.8449 5.16799 21.5947C4.40902 21.2079 3.79209 20.591 3.40529 19.832C3.1551 19.341 3.05589 18.819 3.00978 18.2549C2.96467 17.7027 2.96486 17.0231 2.96486 16.2002V8.85155C1.9775 8.4934 1.23263 7.64338 1.02345 6.59178C0.96018 6.27347 0.96486 5.91492 0.96486 5.49999C0.96486 5.08506 0.96018 4.7265 1.02345 4.40819C1.26294 3.20423 2.20426 2.26291 3.40822 2.02342C3.72653 1.96015 4.08509 1.96483 4.50002 1.96483H19.5C19.9149 1.96483 20.2735 1.96015 20.5918 2.02342C21.7958 2.26291 22.7371 3.20423 22.9766 4.40819C23.0399 4.7265 23.0352 5.08505 23.0352 5.49999Z" fill="currentColor"/></>,
  "check": <><path d="M19.2686 5.26857C19.6727 4.86438 20.3273 4.86438 20.7314 5.26857C21.1356 5.67276 21.1356 6.32727 20.7314 6.73146L9.73144 17.7315C9.32725 18.1357 8.67275 18.1357 8.26855 17.7315L3.26855 12.7315C2.86436 12.3273 2.86436 11.6728 3.26855 11.2686C3.67275 10.8644 4.32725 10.8644 4.73144 11.2686L9 15.5371L19.2686 5.26857Z" fill="currentColor"/></>,
  "chevron-down": <><path d="M17.2686 8.26857C17.6728 7.86438 18.3273 7.86438 18.7315 8.26857C19.1357 8.67276 19.1357 9.32727 18.7315 9.73146L12.7315 15.7315C12.3273 16.1357 11.6728 16.1357 11.2686 15.7315L5.2686 9.73146C4.86441 9.32727 4.86441 8.67276 5.2686 8.26857C5.67279 7.86438 6.3273 7.86438 6.73149 8.26857L12 13.5371L17.2686 8.26857Z" fill="currentColor"/></>,
  "cube-01": <><path d="M19.9648 8.7582L13.0352 12.6088V20.2406L19.6748 16.5521C19.8254 16.4685 19.9052 16.4229 19.9609 16.3881C19.9643 16.3225 19.9648 16.2306 19.9648 16.059V8.7582ZM11.7256 3.33633L5.13086 6.99942L12 10.8148L18.8682 6.99942L12.2744 3.33633C12.1317 3.25703 12.0556 3.21529 12 3.18789C11.9444 3.2153 11.8683 3.25703 11.7256 3.33633ZM4.03809 16.3881C4.09384 16.423 4.17395 16.4681 4.3252 16.5521L10.9648 20.2406V12.6088L4.03516 8.7582V16.059C4.03516 16.2306 4.03474 16.3225 4.03809 16.3881ZM22.0352 16.2787C22.0333 16.5141 22.019 16.7887 21.9326 17.0502C21.8417 17.3253 21.6924 17.5774 21.4961 17.7904C21.2474 18.0603 20.9169 18.2299 20.6797 18.3617L13.2793 22.473C13.0544 22.598 12.7523 22.7786 12.4102 22.849C12.1397 22.9047 11.8603 22.9047 11.5898 22.849C11.2477 22.7786 10.9456 22.598 10.7207 22.473L3.32031 18.3617C3.08308 18.2299 2.75262 18.0603 2.50391 17.7904C2.30759 17.5774 2.15827 17.3253 2.06738 17.0502C1.98098 16.7887 1.96674 16.5141 1.96484 16.2787V7.7211C1.96675 7.48575 1.98101 7.21104 2.06738 6.94961L2.14648 6.74844C2.23583 6.55128 2.35659 6.36923 2.50391 6.20938L2.60059 6.1127C2.83375 5.89769 3.11276 5.75339 3.32031 5.63809L10.7207 1.52676C10.9456 1.40179 11.2477 1.2212 11.5898 1.15078C11.7928 1.10904 12.0007 1.09863 12.2061 1.11953L12.4102 1.15078L12.5361 1.18203C12.8264 1.26546 13.0824 1.41737 13.2793 1.52676L20.6797 5.63809C20.8872 5.75339 21.1663 5.89769 21.3994 6.1127L21.4961 6.20938L21.6348 6.37637C21.7207 6.49227 21.794 6.61703 21.8535 6.74844L21.9326 6.94961L21.9697 7.08145C22.0232 7.30172 22.0336 7.52495 22.0352 7.7211V16.2787Z" fill="currentColor"/></>,
  "dots-horizontal": <><path d="M19 11.9648C18.9807 11.9648 18.9648 11.9807 18.9648 12C18.9648 12.0193 18.9807 12.0352 19 12.0352C19.0097 12.0352 19.0181 12.0307 19.0244 12.0244L19.0352 12L19.0244 11.9756C19.0181 11.9693 19.0097 11.9648 19 11.9648ZM12.0244 11.9756C12.0181 11.9693 12.0097 11.9648 12 11.9648C11.9807 11.9648 11.9648 11.9807 11.9648 12C11.9648 12.0193 11.9807 12.0352 12 12.0352C12.0097 12.0352 12.0181 12.0307 12.0244 12.0244L12.0352 12L12.0244 11.9756ZM5.02441 11.9756C5.01808 11.9693 5.00967 11.9648 5 11.9648C4.98067 11.9648 4.96484 11.9807 4.96484 12C4.96484 12.0193 4.98067 12.0352 5 12.0352C5.00967 12.0352 5.01808 12.0307 5.02441 12.0244L5.03516 12L5.02441 11.9756ZM7.03516 12C7.03516 13.1239 6.1239 14.0352 5 14.0352C3.94633 14.0352 3.07977 13.2342 2.97559 12.208L2.96484 12L2.97559 11.792C3.07977 10.7658 3.94633 9.96484 5 9.96484L5.20801 9.97559C6.23419 10.0798 7.03516 10.9463 7.03516 12ZM14.0352 12C14.0352 13.1239 13.1239 14.0352 12 14.0352C10.8761 14.0352 9.96484 13.1239 9.96484 12C9.96484 10.8761 10.8761 9.96484 12 9.96484L12.208 9.97559C13.2342 10.0798 14.0352 10.9463 14.0352 12ZM21.0352 12C21.0352 13.1239 20.1239 14.0352 19 14.0352C17.8761 14.0352 16.9648 13.1239 16.9648 12C16.9648 10.8761 17.8761 9.96484 19 9.96484L19.208 9.97559C20.2342 10.0798 21.0352 10.9463 21.0352 12Z" fill="currentColor"/></>,
  "file-02": <><path d="M18.9648 6.7998C18.9648 5.94287 18.9643 5.36234 18.9277 4.91406C18.8921 4.47781 18.8277 4.25807 18.751 4.10742C18.5626 3.73794 18.2621 3.43737 17.8926 3.24902C17.7419 3.17227 17.5222 3.10791 17.0859 3.07227C16.6377 3.03565 16.0571 3.03516 15.2002 3.03516H8.7998C7.94287 3.03516 7.36234 3.03565 6.91406 3.07227C6.47781 3.10791 6.25807 3.17227 6.10742 3.24902C5.73794 3.43737 5.43737 3.73794 5.24902 4.10742C5.17227 4.25807 5.10791 4.47781 5.07227 4.91406C5.03565 5.36234 5.03516 5.94287 5.03516 6.7998V17.2002C5.03516 18.0571 5.03565 18.6377 5.07227 19.0859C5.10791 19.5222 5.17227 19.7419 5.24902 19.8926C5.43737 20.2621 5.73794 20.5626 6.10742 20.751C6.25807 20.8277 6.47781 20.8921 6.91406 20.9277C7.36234 20.9643 7.94287 20.9648 8.7998 20.9648H15.2002C16.0571 20.9648 16.6377 20.9643 17.0859 20.9277C17.5222 20.8921 17.7419 20.8277 17.8926 20.751C18.2621 20.5626 18.5626 20.2621 18.751 19.8926C18.8277 19.7419 18.8921 19.5222 18.9277 19.0859C18.9643 18.6377 18.9648 18.0571 18.9648 17.2002V6.7998ZM10 13.9648C10.5716 13.9648 11.0352 14.4284 11.0352 15C11.0352 15.5716 10.5716 16.0352 10 16.0352H8C7.42839 16.0352 6.96484 15.5716 6.96484 15C6.96484 14.4284 7.42839 13.9648 8 13.9648H10ZM14 9.96484C14.5716 9.96484 15.0352 10.4284 15.0352 11C15.0352 11.5716 14.5716 12.0352 14 12.0352H8C7.42839 12.0352 6.96484 11.5716 6.96484 11C6.96484 10.4284 7.42839 9.96484 8 9.96484H14ZM16 5.96484C16.5716 5.96484 17.0352 6.42839 17.0352 7C17.0352 7.57161 16.5716 8.03516 16 8.03516H8C7.42839 8.03516 6.96484 7.57161 6.96484 7C6.96484 6.42839 7.42839 5.96484 8 5.96484H16ZM21.0352 17.2002C21.0352 18.0231 21.0353 18.7027 20.9902 19.2549C20.9441 19.8191 20.8449 20.341 20.5947 20.832C20.2079 21.591 19.591 22.2079 18.832 22.5947C18.341 22.8449 17.8191 22.9441 17.2549 22.9902C16.7027 23.0353 16.0231 23.0352 15.2002 23.0352H8.7998C7.97689 23.0352 7.29725 23.0353 6.74512 22.9902C6.18095 22.9441 5.65899 22.8449 5.16797 22.5947C4.409 22.2079 3.79208 21.591 3.40527 20.832C3.15509 20.341 3.05588 19.8191 3.00977 19.2549C2.96465 18.7027 2.96484 18.0231 2.96484 17.2002V6.7998C2.96484 5.97689 2.96465 5.29725 3.00977 4.74512C3.05588 4.18095 3.15509 3.65899 3.40527 3.16797C3.79208 2.409 4.409 1.79208 5.16797 1.40527C5.65899 1.15509 6.18095 1.05588 6.74512 1.00977C7.29725 0.964654 7.97689 0.964844 8.7998 0.964844H15.2002C16.0231 0.964844 16.7027 0.964654 17.2549 1.00977C17.8191 1.05588 18.341 1.15509 18.832 1.40527C19.591 1.79208 20.2079 2.409 20.5947 3.16797C20.8449 3.65899 20.9441 4.18095 20.9902 4.74512C21.0353 5.29725 21.0352 5.97689 21.0352 6.7998V17.2002Z" fill="currentColor"/></>,
  "filter-lines": <><path d="M15 17C15.5523 17 16 17.4477 16 18C16 18.5523 15.5523 19 15 19H9C8.44772 19 8 18.5523 8 18C8 17.4477 8.44772 17 9 17H15ZM18 11C18.5523 11 19 11.4477 19 12C19 12.5523 18.5523 13 18 13H6C5.44772 13 5 12.5523 5 12C5 11.4477 5.44772 11 6 11H18ZM21 5C21.5523 5 22 5.44772 22 6C22 6.55228 21.5523 7 21 7H3C2.44772 7 2 6.55228 2 6C2 5.44772 2.44772 5 3 5H21Z" fill="currentColor"/></>,
  "inbox-01": <><path d="M20.999 13H18.1182C17.8117 13 17.5316 13.1732 17.3945 13.4473C16.9187 14.3989 15.9458 15 14.8818 15H9.11816C8.05418 15 7.08129 14.3989 6.60546 13.4473C6.46842 13.1732 6.18827 13 5.88183 13H3.00097C3.00091 13.0409 3 13.0851 3 13.1328V15.2002C3 16.0566 3.00035 16.6388 3.03711 17.0889C3.07293 17.5273 3.13808 17.7518 3.21777 17.9082C3.4095 18.2845 3.71554 18.5905 4.09179 18.7822C4.24819 18.8619 4.47271 18.9271 4.91113 18.9629C5.36117 18.9997 5.94341 19 6.7998 19H17.2002C18.0566 19 18.6388 18.9997 19.0889 18.9629C19.5273 18.9271 19.7518 18.8619 19.9082 18.7822C20.2845 18.5905 20.5905 18.2845 20.7822 17.9082C20.8619 17.7518 20.9271 17.5273 20.9629 17.0889C20.9996 16.6388 21 16.0566 21 15.2002V13.1328C21 13.0851 20.9991 13.0409 20.999 13ZM8.96679 5C7.81763 5 7.4812 5.01316 7.20214 5.10938C6.92196 5.20602 6.66684 5.36393 6.45507 5.57129C6.24417 5.77786 6.08139 6.07256 5.56738 7.10059L3.61816 11H5.88183C6.94581 11 7.9187 11.6011 8.39453 12.5527C8.53157 12.8268 8.81173 13 9.11816 13H14.8818C15.1883 13 15.4684 12.8268 15.6055 12.5527C16.0813 11.6011 17.0542 11 18.1182 11H20.3818L18.4326 7.10059C17.9186 6.07256 17.7558 5.77786 17.5449 5.57129C17.3332 5.36393 17.078 5.20602 16.7978 5.10938C16.5188 5.01316 16.1824 5 15.0332 5H8.96679ZM23 15.2002C23 16.0237 23.001 16.7016 22.9561 17.252C22.9101 17.814 22.8117 18.3311 22.5644 18.8164C22.181 19.5689 21.5689 20.181 20.8164 20.5645C20.3311 20.8117 19.814 20.9101 19.2519 20.9561C18.7016 21.001 18.0237 21 17.2002 21H6.7998C5.97631 21 5.29842 21.001 4.74804 20.9561C4.18599 20.9101 3.66889 20.8117 3.18359 20.5645C2.43108 20.181 1.81901 19.5689 1.43554 18.8164C1.18827 18.3311 1.08987 17.814 1.04394 17.252C0.998974 16.7016 0.999996 16.0237 0.999996 15.2002V13.1328C0.999995 12.7371 0.998229 12.445 1.03906 12.1533C1.07337 11.9084 1.13011 11.667 1.20898 11.4326C1.30291 11.1535 1.43527 10.8931 1.6123 10.5391L3.77929 6.20605C4.2284 5.30784 4.54813 4.63967 5.05566 4.14258C5.47921 3.72777 5.98937 3.41207 6.5498 3.21875C7.22145 2.98708 7.96242 3 8.96679 3H15.0332C16.0376 3 16.7785 2.98708 17.4502 3.21875C18.0106 3.41207 18.5208 3.72777 18.9443 4.14258C19.4519 4.63967 19.7716 5.30785 20.2207 6.20605L22.3877 10.5391C22.5647 10.8931 22.6971 11.1535 22.791 11.4326C22.8699 11.6671 22.9266 11.9084 22.9609 12.1533C23.0018 12.445 23 12.7371 23 13.1328V15.2002Z" fill="currentColor"/></>,
  "inbox-read": <><path d="M20.999 13H18.1182C17.8117 13 17.5316 13.1732 17.3945 13.4473C16.9187 14.3989 15.9458 15 14.8818 15H9.11818C8.0542 15 7.08131 14.3989 6.60548 13.4473C6.46844 13.1732 6.18828 13 5.88185 13H3.00099C3.00092 13.0409 3.00001 13.0851 3.00001 13.1328V15.2002C3.00001 16.0566 3.00036 16.6388 3.03712 17.0889C3.07294 17.5273 3.1381 17.7518 3.21778 17.9082C3.40952 18.2845 3.71556 18.5905 4.09181 18.7822C4.24821 18.8619 4.47273 18.9271 4.91114 18.9629C5.36118 18.9997 5.94343 19 6.79982 19H17.2002C18.0566 19 18.6388 18.9997 19.0889 18.9629C19.5273 18.9271 19.7518 18.8619 19.9082 18.7822C20.2845 18.5905 20.5905 18.2845 20.7822 17.9082C20.8619 17.7518 20.9271 17.5273 20.9629 17.0889C20.9997 16.6388 21 16.0566 21 15.2002V13.1328C21 13.0851 20.9991 13.0409 20.999 13ZM23 15.2002C23 16.0237 23.001 16.7016 22.9561 17.252C22.9101 17.814 22.8117 18.3311 22.5645 18.8164C22.181 19.5689 21.5689 20.181 20.8164 20.5645C20.3311 20.8117 19.814 20.9101 19.252 20.9561C18.7016 21.001 18.0237 21 17.2002 21H6.79982C5.97633 21 5.29844 21.001 4.74806 20.9561C4.186 20.9101 3.66891 20.8117 3.18361 20.5645C2.4311 20.181 1.81903 19.5689 1.43556 18.8164C1.18828 18.3311 1.08989 17.814 1.04396 17.252C0.998989 16.7016 1.00001 16.0237 1.00001 15.2002V13.1328C1.00001 12.7371 0.998244 12.445 1.03907 12.1533C1.07339 11.9084 1.13012 11.6671 1.209 11.4326C1.30293 11.1535 1.43528 10.8931 1.61232 10.5391L3.77931 6.20606C4.22841 5.30785 4.54814 4.63968 5.05568 4.14259C5.47922 3.72778 5.98938 3.41207 6.54982 3.21876C7.22146 2.98709 7.96243 3.00001 8.96681 3.00001H13C13.5523 3.00001 14 3.44772 14 4.00001C14 4.55229 13.5523 5.00001 13 5.00001H8.96681C7.81764 5.00001 7.48121 5.01317 7.20216 5.10938C6.92198 5.20602 6.66685 5.36394 6.45509 5.5713C6.24418 5.77787 6.08141 6.07257 5.56739 7.10059L3.61818 11H5.88185C6.94582 11 7.91872 11.6011 8.39454 12.5527C8.53158 12.8268 8.81174 13 9.11818 13H14.8818C15.1883 13 15.4684 12.8268 15.6055 12.5527C16.0813 11.6011 17.0542 11 18.1182 11H20.3897C20.2167 10.5287 20.4214 9.99271 20.8809 9.7627C21.3748 9.51571 21.9757 9.71599 22.2227 10.21L22.3877 10.5391C22.5647 10.8931 22.6971 11.1535 22.791 11.4326C22.8699 11.6671 22.9266 11.9084 22.9609 12.1533C23.0018 12.445 23 12.7371 23 13.1328V15.2002Z" fill="currentColor"/> <circle cx="19" cy="5" r="2" stroke="currentColor" strokeWidth="2"/></>,
  "inbox-unread": <><path d="M20.999 13H18.1182C17.8117 13 17.5316 13.1732 17.3945 13.4473C16.9187 14.3989 15.9458 15 14.8818 15H9.11818C8.0542 15 7.08131 14.3989 6.60548 13.4473C6.46844 13.1732 6.18828 13 5.88185 13H3.00099C3.00092 13.0409 3.00001 13.0851 3.00001 13.1328V15.2002C3.00001 16.0566 3.00036 16.6388 3.03712 17.0889C3.07294 17.5273 3.1381 17.7518 3.21778 17.9082C3.40952 18.2845 3.71556 18.5905 4.09181 18.7822C4.24821 18.8619 4.47273 18.9271 4.91114 18.9629C5.36118 18.9997 5.94343 19 6.79982 19H17.2002C18.0566 19 18.6388 18.9997 19.0889 18.9629C19.5273 18.9271 19.7518 18.8619 19.9082 18.7822C20.2845 18.5905 20.5905 18.2845 20.7822 17.9082C20.8619 17.7518 20.9271 17.5273 20.9629 17.0889C20.9997 16.6388 21 16.0566 21 15.2002V13.1328C21 13.0851 20.9991 13.0409 20.999 13ZM23 15.2002C23 16.0237 23.001 16.7016 22.9561 17.252C22.9101 17.814 22.8117 18.3311 22.5645 18.8164C22.181 19.5689 21.5689 20.181 20.8164 20.5645C20.3311 20.8117 19.814 20.9101 19.252 20.9561C18.7016 21.001 18.0237 21 17.2002 21H6.79982C5.97633 21 5.29844 21.001 4.74806 20.9561C4.186 20.9101 3.66891 20.8117 3.18361 20.5645C2.4311 20.181 1.81903 19.5689 1.43556 18.8164C1.18828 18.3311 1.08989 17.814 1.04396 17.252C0.998989 16.7016 1.00001 16.0237 1.00001 15.2002V13.1328C1.00001 12.7371 0.998244 12.445 1.03907 12.1533C1.07339 11.9084 1.13012 11.6671 1.209 11.4326C1.30293 11.1535 1.43528 10.8931 1.61232 10.5391L3.77931 6.20606C4.22841 5.30785 4.54814 4.63968 5.05568 4.14259C5.47922 3.72778 5.98938 3.41207 6.54982 3.21876C7.22146 2.98709 7.96243 3.00001 8.96681 3.00001H13C13.5523 3.00001 14 3.44772 14 4.00001C14 4.55229 13.5523 5.00001 13 5.00001H8.96681C7.81764 5.00001 7.48121 5.01317 7.20216 5.10938C6.92198 5.20602 6.66685 5.36394 6.45509 5.5713C6.24418 5.77787 6.08141 6.07257 5.56739 7.10059L3.61818 11H5.88185C6.94582 11 7.91872 11.6011 8.39454 12.5527C8.53158 12.8268 8.81174 13 9.11818 13H14.8818C15.1883 13 15.4684 12.8268 15.6055 12.5527C16.0813 11.6011 17.0542 11 18.1182 11H20.3897C20.2167 10.5287 20.4214 9.99271 20.8809 9.7627C21.3748 9.51571 21.9757 9.71599 22.2227 10.21L22.3877 10.5391C22.5647 10.8931 22.6971 11.1535 22.791 11.4326C22.8699 11.6671 22.9266 11.9084 22.9609 12.1533C23.0018 12.445 23 12.7371 23 13.1328V15.2002Z" fill="currentColor"/> <circle cx="19" cy="5" r="3" fill="currentColor"/></>,
  "mail-01": <><path d="M20.9648 8.9873L14.4287 13.5635C13.8378 13.9771 13.3249 14.3566 12.7344 14.5039C12.2524 14.6241 11.7476 14.6241 11.2656 14.5039C10.6751 14.3566 10.1622 13.9771 9.57129 13.5635L3.03516 8.9873V15.2002C3.03516 16.0571 3.03565 16.6377 3.07227 17.0859C3.10791 17.5222 3.17227 17.7419 3.24902 17.8926C3.43737 18.2621 3.73794 18.5626 4.10742 18.751C4.25807 18.8277 4.47781 18.8921 4.91406 18.9277C5.36234 18.9643 5.94287 18.9648 6.7998 18.9648H17.2002C18.0571 18.9648 18.6377 18.9643 19.0859 18.9277C19.5222 18.8921 19.7419 18.8277 19.8926 18.751C20.2621 18.5626 20.5626 18.2621 20.751 17.8926C20.8277 17.7419 20.8921 17.5222 20.9277 17.0859C20.9643 16.6377 20.9648 16.0571 20.9648 15.2002V8.9873ZM6.7998 5.03516C5.94287 5.03516 5.36234 5.03565 4.91406 5.07227C4.47781 5.10791 4.25807 5.17227 4.10742 5.24902C3.73794 5.43737 3.43737 5.73794 3.24902 6.10742C3.19974 6.20415 3.15778 6.32994 3.12305 6.52246L10.7588 11.8672C11.49 12.3791 11.638 12.4631 11.7666 12.4951C11.9198 12.5333 12.0802 12.5333 12.2334 12.4951C12.362 12.4631 12.51 12.3791 13.2412 11.8672L20.876 6.52246C20.8412 6.33004 20.8002 6.20412 20.751 6.10742C20.5626 5.73794 20.2621 5.43737 19.8926 5.24902C19.7419 5.17227 19.5222 5.10791 19.0859 5.07227C18.6377 5.03565 18.0571 5.03516 17.2002 5.03516H6.7998ZM23.0352 15.2002C23.0352 16.0231 23.0353 16.7027 22.9902 17.2549C22.9441 17.8191 22.8449 18.341 22.5947 18.832C22.2079 19.591 21.591 20.2079 20.832 20.5947C20.341 20.8449 19.8191 20.9441 19.2549 20.9902C18.7027 21.0353 18.0231 21.0352 17.2002 21.0352H6.7998C5.97689 21.0352 5.29725 21.0353 4.74512 20.9902C4.18095 20.9441 3.65899 20.8449 3.16797 20.5947C2.409 20.2079 1.79208 19.591 1.40527 18.832C1.15509 18.341 1.05588 17.8191 1.00977 17.2549C0.964654 16.7027 0.964844 16.0231 0.964844 15.2002V8.7998C0.964844 8.18611 0.964914 7.65222 0.983398 7.19141C0.951377 7.02127 0.961674 6.84347 1.01758 6.6748C1.06617 6.13758 1.16554 5.63848 1.40527 5.16797C1.79208 4.409 2.409 3.79208 3.16797 3.40527C3.65899 3.15509 4.18095 3.05588 4.74512 3.00977C5.29725 2.96465 5.97689 2.96484 6.7998 2.96484H17.2002C18.0231 2.96484 18.7027 2.96465 19.2549 3.00977C19.8191 3.05588 20.341 3.15509 20.832 3.40527C21.591 3.79208 22.2079 4.409 22.5947 5.16797C22.8345 5.63848 22.9338 6.13758 22.9824 6.6748C23.0383 6.84347 23.0486 7.02127 23.0166 7.19141C23.0351 7.65222 23.0352 8.18611 23.0352 8.7998V15.2002Z" fill="currentColor"/></>,
  "message-circle-01": <><path d="M20 11.5C20 7.35799 16.6419 4.0002 12.5 4C8.35784 4 4.99997 7.35786 4.99997 11.5C4.99997 12.34 5.13732 13.146 5.3906 13.8975C5.45458 14.0873 5.53471 14.3105 5.58005 14.5283L5.61228 14.7422L5.61911 14.9102C5.61946 15.0731 5.59947 15.2251 5.55661 15.3936C5.48803 15.6631 5.34138 15.9181 5.23435 16.1162L3.77829 18.8105L8.52341 18.3203C8.64747 18.3075 8.8093 18.2879 8.96775 18.2939C9.1 18.299 9.21183 18.314 9.34079 18.3438C9.49683 18.3797 9.66776 18.4482 9.80466 18.501C10.6398 18.8227 11.5481 19 12.5 19C16.6419 18.9998 20 15.642 20 11.5ZM22 11.5C22 16.7466 17.7465 20.9998 12.5 21C11.2983 21 10.1459 20.7769 9.08493 20.3682C8.99405 20.3332 8.94115 20.3128 8.90232 20.2988C8.86391 20.285 8.8698 20.2877 8.89255 20.293C8.90909 20.2935 8.91303 20.2919 8.88669 20.2939C8.85513 20.2964 8.8117 20.3011 8.72946 20.3096L3.60837 20.8389C3.38403 20.8621 3.14596 20.8873 2.94919 20.8896C2.76339 20.8918 2.42915 20.8812 2.10837 20.6855C1.73213 20.456 1.47545 20.0731 1.4072 19.6377C1.34904 19.2665 1.46697 18.9531 1.54001 18.7822C1.61732 18.6014 1.7317 18.3917 1.83884 18.1934L3.47458 15.165C3.54593 15.033 3.58464 14.9622 3.61032 14.9092C3.6116 14.9065 3.61216 14.9037 3.61325 14.9014C3.61136 14.8946 3.61014 14.8863 3.60739 14.877C3.58574 14.8037 3.55168 14.704 3.49509 14.5361C3.17333 13.5815 2.99997 12.56 2.99997 11.5C2.99997 6.25329 7.25327 2 12.5 2C17.7465 2.0002 22 6.25342 22 11.5Z" fill="currentColor"/></>,
  "sliders": <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7h-9" /><path d="M14 17H5" /><circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" /></g>,
  "x-close": <><path d="M17.2686 5.26857C17.6727 4.86438 18.3273 4.86438 18.7314 5.26857C19.1356 5.67276 19.1356 6.32727 18.7314 6.73146L13.4629 12L18.7314 17.2686C19.1356 17.6728 19.1356 18.3273 18.7314 18.7315C18.3273 19.1357 17.6727 19.1357 17.2686 18.7315L12 13.4629L6.73145 18.7315C6.32725 19.1357 5.67275 19.1357 5.26855 18.7315C4.86436 18.3273 4.86436 17.6728 5.26855 17.2686L10.5371 12L5.26855 6.73146C4.86436 6.32727 4.86436 5.67276 5.26855 5.26857C5.67275 4.86438 6.32725 4.86438 6.73145 5.26857L12 10.5371L17.2686 5.26857Z" fill="currentColor"/></>,
  "zap": <><path d="M12.2052 1.33789C12.4994 0.984915 12.9908 0.867821 13.4122 1.05078C13.8335 1.23371 14.0842 1.67225 14.0275 2.12792L13.173 8.96484H19.2921C19.5439 8.96484 19.8045 8.96427 20.0158 8.98339C20.182 8.99845 20.4857 9.03565 20.7746 9.21875L20.8976 9.30566L21.0275 9.42382C21.3135 9.71483 21.4732 10.1106 21.4669 10.5234C21.4606 10.9369 21.2588 11.2504 21.1505 11.4072C21.03 11.5817 20.8625 11.7812 20.7013 11.9746L11.7951 22.6621C11.5009 23.0151 11.0095 23.1321 10.588 22.9492C10.1667 22.7663 9.91603 22.3278 9.97279 21.8721L10.8273 15.0352H4.70815C4.45635 15.0352 4.19578 15.0357 3.98451 15.0166C3.79469 14.9994 3.42436 14.9542 3.10268 14.6943C2.73573 14.3978 2.52525 13.9483 2.53236 13.4766L2.54408 13.3262C2.58843 12.9873 2.75399 12.73 2.84877 12.5928C2.96927 12.4183 3.13686 12.2187 3.29799 12.0254L12.2052 1.33789ZM5.2101 12.9648H12.0001C12.297 12.9649 12.5791 13.0929 12.7755 13.3154C12.9719 13.5379 13.0641 13.8335 13.0275 14.1279L12.465 18.625L18.7902 11.0352H12.0001C11.7033 11.0352 11.4202 10.9071 11.2238 10.6846C11.0276 10.4622 10.9361 10.1663 10.9728 9.87207L11.5343 5.37402L5.2101 12.9648Z" fill="currentColor"/></>,
};

const Icon = ({ name, small }) => (
  <svg className={small ? "idemo-i idemo-i-sm" : "idemo-i"} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

const KIND_ICONS = { conversation: "message-circle-01", automation: "zap", document: "file-02", pod: "cube-01" };

const PEOPLE = {
  camille: { label: "C", tone: "violet" },
  lea: { label: "L", tone: "pink" },
  thomas: { label: "T", tone: "teal" },
  salesops: { label: "💼", tone: "agent-blue", agent: true },
  crm: { label: "📈", tone: "agent-gold", agent: true },
};

const Avatar = ({ who, size }) => {
  const person = PEOPLE[who];
  return (
    <span className={`idemo-av idemo-av-${size || 16} idemo-${person.tone}${person.agent ? " idemo-av-agent" : ""}`}>
      {person.label}
    </span>
  );
};

const INITIAL_ROWS = [
  { id: "acme", kind: "conversation", title: "Follow-up to Acme", who: "salesops", desc: "Tool approval required", state: "blocked", unread: true, time: "2:02 PM", pod: "Sales" },
  { id: "pricing", kind: "conversation", title: "Q4 pricing review", who: "camille", desc: "Camille mentioned you", state: "unread", unread: true, count: 2, time: "1:48 PM", pod: "Sales" },
  { id: "sfdc", kind: "conversation", title: "Pipeline sync", who: "crm", desc: "Connect Salesforce", state: "blocked", unread: false, time: "12:10 PM" },
  { id: "brand", kind: "document", title: "Brand guidelines v3", who: "thomas", desc: "Thomas mentioned you", state: "unread", unread: true, count: 1, time: "11:20 AM", pod: "Marketing" },
  { id: "sync", kind: "document", title: "Weekly sync – Dec 16", desc: "Transcript ready", state: "unread", unread: true, count: 1, time: "10:30 AM" },
  { id: "onboard", kind: "document", title: "Onboarding plan 2027", who: "lea", desc: "Léa shared this document with you", state: "unread", unread: true, count: 1, time: "9:15 AM" },
  { id: "hiring", kind: "conversation", title: "Hiring plan 2027", who: "lea", desc: "Here is the updated plan with the two new roles.", state: "read", unread: false, time: "8:40 AM" },
  { id: "pod", kind: "pod", title: "Marketing", who: "thomas", desc: "Thomas added you as a member", state: "read", unread: false, time: "8:00 AM" },
];

const Indicator = ({ row }) => {
  if (row.state === "blocked") {
    return <span className="idemo-ind"><span className="idemo-blocked-dot" /></span>;
  }
  if (row.state === "unread") {
    return (
      <span className="idemo-ind">
        {row.count > 1 ? <span className="idemo-counter">{row.count}</span> : <span className="idemo-counter idemo-counter-dot" />}
      </span>
    );
  }
  return null;
};

const Row = ({ row, selected, hovered, entering, leaving, pressed }) => {
  const classes = [
    "idemo-row",
    row.unread ? "idemo-row-unread-bg" : "",
    row.unread ? "idemo-row-bold" : "",
    selected ? "idemo-row-selected" : "",
    hovered ? "idemo-row-hovered" : "",
    entering ? "idemo-row-enter" : "",
    leaving ? "idemo-row-leave" : "",
    pressed === `row-${row.id}` ? "idemo-pressed" : "",
  ].join(" ");
  return (
    <div className={classes} data-idemo={`row-${row.id}`}>
      <span className="idemo-kind"><Icon name={KIND_ICONS[row.kind]} /></span>
      <div className="idemo-col">
        <div className="idemo-top">
          <span className="idemo-title">{row.title}</span>
          <span className="idemo-trail"><Indicator row={row} /></span>
          <span className="idemo-hover">
            <span className="idemo-time">{row.time}</span>
            <span className="idemo-hbtn"><Icon name={row.unread ? "inbox-read" : "inbox-unread"} /></span>
            <span className={`idemo-hbtn${pressed === `archive-${row.id}` ? " idemo-hbtn-pressed" : ""}`} data-idemo={`archive-${row.id}`}><Icon name="archive" /></span>
            <span className="idemo-hbtn"><Icon name="dots-horizontal" /></span>
          </span>
        </div>
        <div className="idemo-preview">
          <div className="idemo-desc">
            {row.who && <span className="idemo-desc-lead"><Avatar who={row.who} /></span>}
            <span className={row.state === "working" ? "idemo-shimmer" : ""}>{row.desc}</span>
          </div>
          {row.pod && row.kind !== "pod" && (
            <div className="idemo-place"><Icon name="cube-01" small />{row.pod}</div>
          )}
        </div>
      </div>
    </div>
  );
};

const Conversation = ({ step, pressed }) => {
  if (step === "empty") {
    return (
      <div className="idemo-home">
        <div className="idemo-greeting">What can I help with, Alex?</div>
        <div className="idemo-composer">Ask anything</div>
      </div>
    );
  }
  if (step === "sfdc") {
    return (
      <>
        <div className="idemo-ph"><div className="idemo-ph-title">Pipeline sync</div><span className="idemo-ghost"><Icon name="dots-horizontal" /></span></div>
        <div className="idemo-conv">
          <div className="idemo-umsg">@CRM sync this week's new deals into the pipeline report.</div>
          <div className="idemo-amsg">
            <div className="idemo-who"><Avatar who="crm" size={28} />CRM <span>12:10 PM</span></div>
            <div className="idemo-body">I need access to Salesforce to read your deals.</div>
            <div className="idemo-card">
              <div className="idemo-card-head"><span className="idemo-av idemo-av-28 idemo-card-icon"><Icon name="cube-01" /></span>Connect account</div>
              <div className="idemo-card-label">Dust needs access to Salesforce to complete this action.</div>
              <div className="idemo-card-label">Once connected, Salesforce will remain connected for future requests.</div>
              <div className="idemo-btns">
                <span className="idemo-btn idemo-btn-outline"><Icon name="x-close" />Decline</span>
                <span className="idemo-btn idemo-btn-highlight"><Icon name="check" />Connect Salesforce</span>
              </div>
            </div>
          </div>
        </div>
        <div className="idemo-composer">Ask anything</div>
      </>
    );
  }
  return (
    <>
      <div className="idemo-ph"><div className="idemo-ph-title">Follow-up to Acme</div><span className="idemo-ghost"><Icon name="dots-horizontal" /></span></div>
      <div className="idemo-conv">
        <div className="idemo-umsg">@SalesOps draft a follow-up to Acme after yesterday's demo and send it to Jane.</div>
        <div className="idemo-amsg">
          <div className="idemo-who"><Avatar who="salesops" size={28} />SalesOps <span>2:02 PM</span></div>
          {step === "ask" && (
            <>
              <div className="idemo-body">Here is the follow-up for Jane. I need your approval to send it.</div>
              <div className="idemo-card idemo-card-pulse">
                <div className="idemo-card-head">
                  <span className="idemo-av idemo-av-28 idemo-card-icon"><Icon name="mail-01" /></span>
                  <span className="idemo-card-title">Allow SalesOps to use Gmail?</span>
                  <span className="idemo-btn idemo-btn-ghost">Review details</span>
                </div>
                <div className="idemo-card-label">Send Gmail email</div>
                <div className="idemo-btns">
                  <span className="idemo-btn idemo-btn-outline"><Icon name="x-close" />Decline</span>
                  <span className={`idemo-btn idemo-btn-highlight${pressed === "allow" ? " idemo-pressed" : ""}`} data-idemo="allow"><Icon name="check" />Allow</span>
                </div>
              </div>
            </>
          )}
          {step === "working" && <div className="idemo-activity idemo-shimmer">Sending Gmail email</div>}
          {step === "done" && (
            <>
              <div className="idemo-activity">Completed<Icon name="chevron-down" /></div>
              <div className="idemo-body">The email to Jane is sent. I added a follow-up task for next Tuesday.</div>
            </>
          )}
        </div>
      </div>
      <div className="idemo-composer">Ask anything</div>
    </>
  );
};

export const InboxDemo = () => {
  const stageRef = useRef(null);
  const visibleRef = useRef(true);
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [filter, setFilter] = useState(null);
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [panel, setPanel] = useState("empty");
  const [pressed, setPressed] = useState(null);
  const [entering, setEntering] = useState(null);
  const [leaving, setLeaving] = useState(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return undefined;
    }
    let cancelled = false;

    // Pause while the demo is off screen.
    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
    });
    observer.observe(stage);

    const wait = async (ms) => {
      let left = ms;
      while (left > 0) {
        if (cancelled) {
          throw new Error("idemo-stop");
        }
        const step = Math.min(left, 100);
        await new Promise((resolve) => setTimeout(resolve, step));
        if (visibleRef.current) {
          left -= step;
        }
      }
    };
    const rest = () => {
      const box = stage.getBoundingClientRect();
      setCursor({ x: box.width * 0.72, y: box.height * 0.62 });
    };
    const moveTo = async (key, fx = 0.5, fy = 0.5) => {
      await wait(60);
      const el = stage.querySelector(`[data-idemo="${key}"]`);
      if (el) {
        const s = stage.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        setCursor({ x: r.left - s.left + r.width * fx, y: r.top - s.top + r.height * fy });
      }
      await wait(850);
    };
    const click = async (key, fx, fy) => {
      await moveTo(key, fx, fy);
      setPressed(key);
      await wait(170);
      setPressed(null);
    };
    const update = (id, patch) => setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));

    // Narrow screens hide the conversation panel (see /inbox-demo.css).
    const isListOnly = () => window.matchMedia("(max-width: 760px)").matches;

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      // A still frame: the Blocked filter on and the approval request open.
      setFilter("blocked");
      if (!isListOnly()) {
        setSelected("acme");
        update("acme", { unread: false });
        setPanel("ask");
      }
      return () => observer.disconnect();
    }

    const play = async () => {
      for (;;) {
        setRows(INITIAL_ROWS);
        setFilter(null);
        setSelected(null);
        setHovered(null);
        setPanel("empty");
        setEntering(null);
        setLeaving(null);
        rest();
        await wait(1600);

        // 1. Click the Blocked quick filter: only items waiting for you stay.
        await click("quick-blocked");
        setFilter("blocked");
        await wait(1300);

        if (!isListOnly()) {
          // 2. Open the approval request.
          await click("row-acme", 0.35, 0.3);
          setSelected("acme");
          update("acme", { unread: false });
          setPanel("ask");
          await wait(2800);

          // 3. Allow: the agent works again.
          await click("allow");
          update("acme", { state: "working", desc: "Sending Gmail email" });
          setPanel("working");
          await wait(2100);

          // 4. Done: you are looking at it, so the item is read.
          update("acme", { state: "read", desc: "The email to Jane is sent. I added a follow-up task for next Tuesday." });
          setPanel("done");
          await wait(1900);

          // 5. Archive it from the hover actions; the next item opens.
          await moveTo("row-acme", 0.6, 0.3);
          setHovered("acme");
          await wait(350);
          await click("archive-acme");
          setLeaving("acme");
          await wait(380);
          setRows((current) => current.filter((row) => row.id !== "acme"));
          setHovered(null);
          setLeaving(null);
          setSelected("sfdc");
          setPanel("sfdc");
          await wait(2000);
        }

        // 6. Turn the filter off: back to the full Inbox.
        await click("quick-blocked");
        setFilter(null);
        rest();
        await wait(1400);

        // 7. New activity elsewhere: the dot becomes a count and the item moves to the top.
        setRows((current) => {
          const brand = { ...current.find((row) => row.id === "brand"), count: 2, time: "2:05 PM" };
          return [brand, ...current.filter((row) => row.id !== "brand")];
        });
        setEntering("brand");
        await wait(2800);
      }
    };
    play().catch(() => {});

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  const shown = rows.filter((row) => !filter || row.state === filter || row.id === selected);
  const working = shown.filter((row) => row.state === "working");
  const others = shown.filter((row) => row.state !== "working");
  const counts = {
    blocked: rows.filter((row) => row.state === "blocked").length,
    unread: rows.filter((row) => row.unread).length,
  };
  const renderRow = (row) => (
    <Row
      key={row.id}
      row={row}
      selected={selected === row.id}
      hovered={hovered === row.id}
      entering={entering === row.id}
      leaving={leaving === row.id}
      pressed={pressed}
    />
  );

  return (
    <div className="idemo-wrap not-prose">
      <div className="idemo-stage" ref={stageRef} aria-hidden="true">
        <section className="idemo-inbox">
          <div className="idemo-ph">
            <div className="idemo-tabs">
              <span className="idemo-tab idemo-tab-on"><Icon name="inbox-01" />Inbox</span>
              <span className="idemo-tab"><Icon name="archive" />Archived</span>
            </div>
            <span className="idemo-ghost idemo-flip"><Icon name="sliders" /></span>
          </div>
          <div className="idemo-toolbar">
            <span className="idemo-btn idemo-btn-outline idemo-select"><span className="idemo-checkbox" /><span className="idemo-select-sep" /><Icon name="chevron-down" /></span>
            <span className="idemo-btn idemo-btn-outline idemo-btn-icon"><Icon name="filter-lines" /><Icon name="chevron-down" /></span>
            <div className="idemo-quick">
              {[["blocked", "Blocked", "idemo-dot-blocked"], ["unread", "Unread", "idemo-dot-unread"]].map(([key, label, dot]) => (
                <span
                  key={key}
                  data-idemo={`quick-${key}`}
                  className={`idemo-qbtn${filter === key ? " idemo-qbtn-on" : ""}${pressed === `quick-${key}` ? " idemo-pressed" : ""}`}
                >
                  <span className="idemo-slot"><span className={`idemo-qdot ${dot}`} /></span>
                  {label} <span className="idemo-num">({counts[key]})</span>
                </span>
              ))}
            </div>
          </div>
          <div className="idemo-list">
            {working.length > 0 && (
              <>
                <div className="idemo-section">In progress <span className="idemo-spinner" /></div>
                <div className="idemo-group">{working.map(renderRow)}</div>
              </>
            )}
            <div className="idemo-section">Today</div>
            <div className="idemo-group">{others.map(renderRow)}</div>
          </div>
        </section>
        <section className="idemo-panel">
          <Conversation step={panel} pressed={pressed} />
        </section>
        <svg className="idemo-cursor" viewBox="0 0 20 20" style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}>
          <path d="M3 2l13 7-6 1.5L7 17z" fill="#1c1917" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};
